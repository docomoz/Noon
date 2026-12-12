// Composes a GitHub README hero showcase (1600×1040 @2x PNG with rounded corners)
// placing the Light and Dark native Noon panels side-by-side over the dawn/dusk lake backdrop.
//
//   swift scripts/make_readme_hero.swift <light-panel-3x.png> <dark-panel-3x.png> <backdrop.webp> <out.png> [light|dark]
import AppKit
import ImageIO
import UniformTypeIdentifiers

let args = CommandLine.arguments
guard args.count == 5 || args.count == 6 else {
    fputs("usage: swift make_readme_hero.swift <light-panel-3x.png> <dark-panel-3x.png> <backdrop> <out.png> [light|dark]\n", stderr)
    exit(1)
}

func loadCGImage(_ path: String) -> CGImage {
    let url = URL(fileURLWithPath: path) as CFURL
    guard let src = CGImageSourceCreateWithURL(url, nil),
          let img = CGImageSourceCreateImageAtIndex(src, 0, nil) else {
        fputs("✗ failed to load image: \(path)\n", stderr)
        exit(1)
    }
    return img
}

let lightPanel = loadCGImage(args[1])
let darkPanel = loadCGImage(args[2])
let backdrop = loadCGImage(args[3])
let output = args[4]
let isDark = (args.count == 6 && args[5] == "dark")

let W: CGFloat = 1600
let H: CGFloat = 1040
let cornerRadius: CGFloat = 36

let space = CGColorSpaceCreateDeviceRGB()
guard let ctx = CGContext(
    data: nil,
    width: Int(W),
    height: Int(H),
    bitsPerComponent: 8,
    bytesPerRow: 0,
    space: space,
    bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue
) else {
    fputs("✗ failed to create CGContext\n", stderr)
    exit(1)
}

ctx.interpolationQuality = .high
ctx.setAllowsAntialiasing(true)
ctx.setShouldAntialias(true)

let canvasRect = CGRect(x: 0, y: 0, width: W, height: H)
let clipPath = CGPath(roundedRect: canvasRect, cornerWidth: cornerRadius, cornerHeight: cornerRadius, transform: nil)

// Clip everything cleanly to the rounded card (transparent outer corners blend into GitHub light & dark).
ctx.saveGState()
ctx.addPath(clipPath)
ctx.clip()

// Draw backdrop aspect-fill, anchored slightly toward the horizon/sun reflection.
let bgW = CGFloat(backdrop.width)
let bgH = CGFloat(backdrop.height)
let bgScale = max(W / bgW, H / bgH)
let drawW = bgW * bgScale
let drawH = bgH * bgScale
let bgRect = CGRect(x: (W - drawW) / 2, y: (H - drawH) / 2, width: drawW, height: drawH)
ctx.draw(backdrop, in: bgRect)

// Very gentle ambient scrim so both panels sit naturally in the scene without washing out the lake.
if isDark {
    ctx.setFillColor(CGColor(red: 0.02, green: 0.05, blue: 0.09, alpha: 0.14))
    ctx.fill(canvasRect)
} else {
    ctx.setFillColor(CGColor(red: 0.98, green: 0.97, blue: 0.94, alpha: 0.08))
    ctx.fill(canvasRect)
}

// Compute exact placement from the visible panel body (removing the 3x shadow padding used in NoonApp.swift:
// top 72pt = 216px, leading/trailing 88pt = 264px, bottom 100pt = 300px).
let padTopPx: CGFloat = 72 * 3
let padSidePx: CGFloat = 88 * 3
let padBottomPx: CGFloat = 100 * 3

let rawW = CGFloat(lightPanel.width)
let rawH = CGFloat(lightPanel.height)
let bodySrcW = rawW - 2 * padSidePx
let bodySrcH = rawH - padTopPx - padBottomPx

let targetBodyH: CGFloat = 860
let scale = targetBodyH / bodySrcH
let targetBodyW = bodySrcW * scale
let gap: CGFloat = 96

let totalBodiesW = targetBodyW * 2 + gap
let leftBodyX = (W - totalBodiesW) / 2
let rightBodyX = leftBodyX + targetBodyW + gap
// Core Graphics y=0 is bottom: give slightly more room below (98px) for the downward drop shadow and 82px above.
let bodyBottomY: CGFloat = 98

func panelDrawRect(bodyX: CGFloat) -> CGRect {
    CGRect(
        x: bodyX - padSidePx * scale,
        y: bodyBottomY - padBottomPx * scale,
        width: rawW * scale,
        height: rawH * scale
    )
}

ctx.draw(lightPanel, in: panelDrawRect(bodyX: leftBodyX))
ctx.draw(darkPanel, in: panelDrawRect(bodyX: rightBodyX))

ctx.restoreGState()

// Crisp 1pt (2px) hairline border inside the rounded card so the frame edge reads cleanly on white & dark GitHub.
let strokeRect = canvasRect.insetBy(dx: 1, dy: 1)
let strokePath = CGPath(roundedRect: strokeRect, cornerWidth: cornerRadius - 1, cornerHeight: cornerRadius - 1, transform: nil)
ctx.addPath(strokePath)
ctx.setLineWidth(2)
ctx.setStrokeColor(isDark
    ? CGColor(red: 1, green: 1, blue: 1, alpha: 0.14)
    : CGColor(red: 0.08, green: 0.12, blue: 0.14, alpha: 0.10))
ctx.strokePath()

guard let outImage = ctx.makeImage(),
      let dest = CGImageDestinationCreateWithURL(URL(fileURLWithPath: output) as CFURL, UTType.png.identifier as CFString, 1, nil) else {
    fputs("✗ failed to encode output image\n", stderr)
    exit(1)
}
CGImageDestinationAddImage(dest, outImage, nil)
guard CGImageDestinationFinalize(dest) else {
    fputs("✗ failed to write \(output)\n", stderr)
    exit(1)
}
print("✓ \(output) (\(Int(W))×\(Int(H)))")
