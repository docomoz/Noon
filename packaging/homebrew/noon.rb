cask "noon" do
  version "1.13"
  sha256 "1980d12ae18a9c762d783481815994d92f8d33550e5d255386ecfc7db022f412"

  url "https://github.com/docomoz/Noon/releases/download/v#{version}/Noon.dmg"
  name "Noon"
  desc "Menu bar ambient sound mixer for focus and calm"
  homepage "https://github.com/docomoz/Noon"

  livecheck do
    url :url
    strategy :github_latest
  end

  auto_updates true
  depends_on macos: :sonoma

  app "Noon.app"

  uninstall quit: "app.noon.mac"

  zap trash: [
    "~/Library/Caches/app.noon.mac",
    "~/Library/HTTPStorages/app.noon.mac",
    "~/Library/HTTPStorages/app.noon.mac.binarycookies",
    "~/Library/Preferences/app.noon.mac.plist",
    "~/Library/Saved Application State/app.noon.mac.savedState",
  ]

  # Remove this block once releases are signed with Developer ID and notarized.
  caveats <<~EOS
    Noon is not notarized yet, so macOS blocks the first launch.
    Open System Settings -> Privacy & Security and click "Open Anyway",
    or run:
      xattr -dr com.apple.quarantine #{appdir}/Noon.app
  EOS
end
