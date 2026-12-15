# Brainy Elephant Sound Meter — 1.0.0 release candidate

A testable Android sound meter built for Brainy Elephant Ltd, using a monochrome serif **Be** identity, a green/amber/red sound gauge, live graph and min/average/max values.

## Verification
- GitHub Actions assembles the Android APK, checks the application ID/version and verifies the debug signature.
- The microphone tries supported sample rates (44,100, 48,000 and 16,000 Hz).
- Audio samples are processed locally. Neither raw audio nor recordings are retained or uploaded.
- Meter values are **uncalibrated indicative estimates**, not certified dB SPL; colours are app-level display categories, **not hearing safety limits**.
- AdMob uses Google's **test identifiers only**, with UMP consent checks. Test ads earn no revenue.

## Required before production
1. Test on a physical Android device including Samsung Galaxy A14, microphone permission, screen sizing, reset/pause, noisy and quiet environments, and privacy options.
2. Calibrate against a reliable reference meter and substantiate how the estimate is labelled, or explicitly retain illustrative-only measurements.
3. Configure Brainy Elephant's own AdMob application ID, ad-unit ID and associated UMP privacy message; complete Play Data safety disclosures and privacy policy.
4. Build and sign a **release** app bundle (AAB), then complete Google Play testing and publishing checks.

The built artifact is a **debug-signed internal release candidate**, not a Google Play production-ready release. Do not distribute it as a certified sound level meter.
