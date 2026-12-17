# Snake — iOS preparation (v1.8)

The Apple build uses the **same shared HTML5 game** as Android:
`games/brainy-snake/index.html`.

The Android test APK can be built on existing computers; **this iOS project has not been compiled or tested on Apple hardware**.

When a Mac is available:
1. Install Xcode and XcodeGen (`brew install xcodegen`).
2. In the `snake-ios` directory run `xcodegen generate`.
3. Open `Snake.xcodeproj` in Xcode.
4. Select the Brainy Elephant Apple development team; update bundle identifier if necessary.
5. Confirm the shared HTML is included in the app bundle, test on iPhone, review touch/audio/privacy and ads, and add the approved App Store icon assets.
6. Prepare TestFlight/App Store signing and submit when approved.

No live advertising, tracking, purchases or Apple-specific permissions have been implemented. Apple compliance and final assets need review before publication.
