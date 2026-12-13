TGBT2 RECOVERED SOURCE — NOT A VERIFIED GOOGLE PLAY RELEASE

Reconstructed on 27 November 2026 from the user-supplied TGBT2.apk,
settings.gradle and index(1).html.

Exact web app assets and launcher raster images were extracted from the APK.
The Java Android WebView launcher, manifest and Gradle configuration have
been recreated, not recovered byte-for-byte. The original APK's package name,
version and SDK values were reported in the prior APK inspection; these
settings are provisional until a test build is verified.

Open the folder containing settings.gradle in Android Studio. Gradle 8.11.1
and Android SDK 36 are required. A Gradle wrapper is not included.

IMPORTANT: No release bundle has been compiled or signed from this source.
Do not upload to Google Play before a successful device test and release
AAB build. Keep original TGBT2.apk and signing keys; do not alter TGBT1.

27 NOVEMBER 2026 REPAIR: Added gradlew, gradlew.bat, gradle/wrapper/gradle-wrapper.properties,
and a custom minimal wrapper bootstrap jar. Note: this is NOT the official Gradle wrapper
binary. The Java launcher downloads the official Gradle 8.11.1 distribution over HTTPS
and launches its Gradle process. It has not been Android Studio/Windows tested.
You must have a suitable JDK installed. Android Studio can alternatively select
Gradle 8.11.1 through its Gradle settings. The original APK assets remain unchanged.
