# Brainy Elephant Ltd — Standing Development Agreements

**Purpose:** This is the shared working agreement for future ChatGPT conversations and development of Brainy Elephant Ltd applications. Read this before making app changes or restarting an established workflow. Update it when the user explicitly agrees to a new standing rule. These agreements apply across the portfolio, not only Snake.

## Communication: mandatory
1. **Keep explanations short.** Be direct, clear and concise. Do not give long explanations unless asked.
2. **Don't go round in circles.** Do not repeat answers, revisit decisions already settled, ask questions already answered, or make the user re-explain prior work.
3. Prefer **one practical step at a time**, especially when guiding actions in Android Studio, GitHub or Play Console.
4. Do not display long code listings unless the user asks for them.
5. Be accurate about what is actually completed; never call an APK built or verified until it exists and has been checked.
6. When the user requests an APK, build it and provide the verified download; do not substitute a description of planned work.
7. Respect established branding and design choices. Do not add extra slogans, flags, company-name text, or features the user has not requested.
8. When reviewing UI changes, show visual previews in the conversation when requested. Testing on the actual device is part of the routine, not an inconvenience.

## Platform strategy: Android now, iOS later
- **All Brainy Elephant apps and games must be developed with BOTH Android and Apple iOS compatibility in mind from the start.**
- The user currently does **not** have an iMac/Mac. Do not repeatedly explain or ask about this.
- Continue Android development and real-device testing now; keep shared gameplay, UI assets and logic reusable for an eventual Apple version.
- When a Mac becomes available, use it to finish the iOS projects, signing, testing and App Store submission. Do not needlessly rewrite entire apps.
- Do not imply that an Android APK is an iOS installation file; Android uses APK/AAB, iOS requires its own build.
- Preserve appropriate source assets and settings for both stores. Plan privacy, ad consent, store imagery and identifiers without prematurely claiming Apple compliance.

## Development/testing routine
**Build → provide APK → test on Samsung Galaxy A14 → user reports results → refine → next version.**
- The user is comfortable testing successive APKs. Follow this routine without refusing to build merely because design refinement remains.
- First public version of each app is v1.0; subsequent versions are v1.1, v1.2, etc. Android `versionCode` increases each release (e.g., 10, 11, 12).
- Keep Android application/package IDs stable per app.
- **APK updates must install over previous versions** when signed with the same certificate. Debug builds from different ephemeral GitHub Actions signing keys do NOT meet this requirement.
- Use the established Brainy Elephant `brainyelephant.jks` key (alias `brainyelephant`) for proper release signing when securely configured. Never ask the user to expose or paste signing passwords into chat or commit signing keys to GitHub. Until securely configured, label builds as debug-signed and explain update limitations briefly.
- Never repackage or re-sign an Android APK ad hoc and present it as an equivalent to the tested Gradle build; use the normal Android build workflow. Verify successful build and actual file before supplying a download.
- When sharing a test APK, identify its actual version and relevant changes in a few lines.

## Design and branding
- Brainy Elephant's `Be` identifier is **black lettering inside a white circle**. Preserve approved lettering/shape as closely as possible. Do not invent a different wordmark.
- App-specific naming and presentation decisions must be respected; for Snake the title is **Snake**, not **Brainy Snake**.
- User currently prefers **black-and-white/greyscale Snake styling**, no navy/blue bleed-through and no white corner border on its launcher icon (Samsung A14 launcher crops corners).
- The four Snake directional controls should be **large, responsive and comfortable**; menu controls remain normal size.
- Advertising should be planned as part of monetisation, but never obscure gameplay, controls or scores. Test builds may have reserved ad space without live ads.

## Current Snake development context (December 2026)
- Repo: `brainyelephant1001/brainyelephant`, development branch: `brainy-games-development`.
- Game: `games/brainy-snake/index.html`; Android: `snake-android/`; CI: `.github/workflows/brainy-snake-android.yml`.
- Samsung A14 is the user test phone.
- Recent version sequence: v1.4 score 130; v1.5 score 430; v1.6 score 390; v1.7 introduced more responsive input, adder-style black/white diamond markings and a less odd forked tongue. The first v1.7 manually repackaged APK failed to install; a corrected GitHub-built v1.7 APK followed.
- User feedback governs future revisions. Preserve smooth animation, gradual acceleration, easier controls, and approved icon/branding.

## Continuity across new chats
- Before starting work on this repository, read this file and the relevant app source, then continue from the latest version.
- Do not assume ChatGPT automatically retrieves GitHub documents in every chat. If context is missing, actively fetch this file with the GitHub connector.
- User should not have to repeat standing agreements simply because a chat was restarted.
