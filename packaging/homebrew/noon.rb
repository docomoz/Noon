cask "noon" do
  version "1.13"
  sha256 "b82602d984cb44be68e783d36e67baa7cf21a70000b76fe4df302f5edac42f18"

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
end
