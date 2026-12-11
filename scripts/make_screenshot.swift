// Frames a raw capture of the Noon panel into a 2880×1800 Mac App Store screenshot.
//
//   swift scripts/make_screenshot.swift <panel.png> "<Title>" "<Subtitle>" <out.png> [palette]
//
// Palettes: indigo (default), ocean, daylight, ember, studio.
import AppKit
import ImageIO
import UniformTypeIdentifiers

let args = CommandLine.arguments
guard args.count == 5 || args.count == 6, let panel = NSImage(contentsOfFile: args[1]) else {
    print("usage: swift make_screenshot.swift <panel.png> \"<Title>\" \"<Subtitle>\" <out.png> [indigo|ocean|daylight|ember|studio]")
    exit(1)
}
let title = args[2], subtitle = args[3], output = args[4]
let paletteName = args.count == 6 ? args[5] : "indigo"
let icon = NSImage(contentsOfFile: "Resources/icon-1024.png")

struct Palette {
    let stops: [UInt32]
    let glows: [(x: CGFloat, y: CGFloat, r: CGFloat, color: UInt32, alpha: CGFloat)]
    let darkText: Bool
}

let palettes: [String: Palette] = [
    "indigo": Palette(
        stops: [0x261E63, 0x151436, 0x0B1936],
        glows: [(480, 1520, 1300, 0x7B5CFF, 0.52), (2480, 320, 1350, 0x1FC8D8, 0.40), (2250, 1650, 820, 0x34D399, 0.22)],
        darkText: false
    ),
    "ocean": Palette(
        stops: [0x0D2C4D, 0x0A1C38, 0x071326],
        glows: [(520, 1480, 1300, 0x14A9D6, 0.44), (2400, 420, 1400, 0x6D5BFF, 0.42), (2100, 1550, 900, 0x2DD4BF, 0.24)],
        darkText: false
    ),
    "daylight": Palette(
        stops: [0xF5F7FC, 0xEAEEF8, 0xE2E8F5],
        glows: [(460, 1500, 1250, 0xFF8A75, 0.24), (2460, 360, 1350, 0x63A4FF, 0.24), (2150, 1600, 900, 0xC4B5FD, 0.25)],
        darkText: true
    ),
    "ember": Palette(
        stops: [0x351B18, 0x1E1418, 0x12131E],
        glows: [(500, 1480, 1300, 0xF97316, 0.42), (2420, 340, 1300, 0xF59E0B, 0.34), (2200, 1600, 850, 0xE11D48, 0.22)],
        darkText: false
    ),
    "studio": Palette(
        stops: [0xF8F5FA, 0xEFEBF7, 0xE6EDF8],
        glows: [(480, 1520, 1250, 0xF472B6, 0.22), (2450, 350, 1300, 0x818CF8, 0.24), (2250, 1620, 900, 0x38BDF8, 0.20)],
        darkText: true
    ),
]
let palette = palettes[paletteName] ?? palettes["indigo"]!

let W: CGFloat = 2880, H: CGFloat = 1800
let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: Int(W), pixelsHigh: Int(H), bitsPerSample: 8,
                           samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB,
                           bytesPerRow: 0, bitsPerPixel: 0)!
NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
let ctx = NSGraphicsContext.current!.cgContext
let space = CGColorSpaceCreateDeviceRGB()

func rgb(_ hex: UInt32, _ a: CGFloat = 1) -> CGColor {
    CGColor(red: CGFloat((hex >> 16) & 0xFF) / 255, green: CGFloat((hex >> 8) & 0xFF) / 255,
            blue: CGFloat(hex & 0xFF) / 255, alpha: a)
}
func glow(_ x: CGFloat, _ y: CGFloat, _ r: CGFloat, _ color: UInt32, _ a: CGFloat) {
    let g = CGGradient(colorsSpace: space, colors: [rgb(color, a), rgb(color, 0)] as CFArray, locations: [0, 1])!
    ctx.drawRadialGradient(g, startCenter: CGPoint(x: x, y: y), startRadius: 0,
                           endCenter: CGPoint(x: x, y: y), endRadius: r, options: [])
}

let base = CGGradient(colorsSpace: space, colors: palette.stops.map { rgb($0) } as CFArray,
                      locations: [0, 0.55, 1])!
ctx.drawLinearGradient(base, start: CGPoint(x: 0, y: H), end: CGPoint(x: W, y: 0), options: [])
for g in palette.glows { glow(g.x, g.y, g.r, g.color, g.alpha) }

// Brand header (icon + "Noon" wordmark) on the left.
let left: CGFloat = 210
let ink = palette.darkText ? NSColor(srgbRed: 0.08, green: 0.09, blue: 0.14, alpha: 1) : NSColor.white

if let icon {
    icon.draw(in: NSRect(x: left - 20, y: 1275, width: 220, height: 220))
}
let brandAttr = NSAttributedString(string: "Noon", attributes: [
    .font: NSFont.systemFont(ofSize: 66, weight: .semibold),
    .foregroundColor: ink.withAlphaComponent(0.90),
])
brandAttr.draw(at: NSPoint(x: left + 225, y: 1345))

@discardableResult
func draw(_ text: String, size: CGFloat, weight: NSFont.Weight, alpha: CGFloat, topY: CGFloat, width: CGFloat) -> CGFloat {
    let style = NSMutableParagraphStyle()
    style.lineSpacing = size * 0.14
    let font = NSFont.systemFont(ofSize: size, weight: weight)
    let attributed = NSAttributedString(string: text, attributes: [
        .font: font, .foregroundColor: ink.withAlphaComponent(alpha), .paragraphStyle: style,
    ])
    let bounds = attributed.boundingRect(with: NSSize(width: width, height: 1000), options: [.usesLineFragmentOrigin])
    attributed.draw(with: NSRect(x: left, y: topY - bounds.height, width: width, height: bounds.height),
                    options: [.usesLineFragmentOrigin])
    return topY - bounds.height
}

let titleBottom = draw(title, size: 112, weight: .bold, alpha: 1.0, topY: 1165, width: 1320)
draw(subtitle, size: 52, weight: .regular, alpha: palette.darkText ? 0.72 : 0.80, topY: titleBottom - 54, width: 1260)

// Panel on the right, scaled cleanly to fill height.
let maxH: CGFloat = 1720, maxW: CGFloat = 1140
let scale = min(maxH / panel.size.height, maxW / panel.size.width)
let size = NSSize(width: panel.size.width * scale, height: panel.size.height * scale)
let rect = NSRect(x: W - 190 - size.width + (maxW - size.width) / 2, y: (H - size.height) / 2,
                  width: size.width, height: size.height)
panel.draw(in: rect, from: .zero, operation: .sourceOver, fraction: 1)

NSGraphicsContext.current = nil

// Flatten to opaque RGB (no alpha channel — App Store Connect rejects screenshots with transparency).
let opaqueCtx = CGContext(
    data: nil, width: Int(W), height: Int(H), bitsPerComponent: 8, bytesPerRow: 0,
    space: space, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue
)!
opaqueCtx.draw(rep.cgImage!, in: CGRect(x: 0, y: 0, width: W, height: H))
let flatImage = opaqueCtx.makeImage()!
let dest = CGImageDestinationCreateWithURL(URL(fileURLWithPath: output) as CFURL, UTType.png.identifier as CFString, 1, nil)!
CGImageDestinationAddImage(dest, flatImage, nil)
guard CGImageDestinationFinalize(dest) else {
    fputs("✗ failed to write \(output)\n", stderr)
    exit(1)
}
print("✓ \(output)")
