# Quick Links App

A modern, beautiful quick links manager that works as both a web app and native Android app.

## Features
- ✨ Add and manage quick access links
- 🔍 Real-time search functionality
- 🎨 Premium glassmorphism UI design
- 💾 Local storage persistence
- 📱 Native Android APK support via Capacitor

## Web Usage
Simply open `www/index.html` in your browser to use the web version.

## Building Android APK

### Prerequisites
- Node.js installed
- Android SDK configured with ANDROID_HOME environment variable

### Build Steps
1. Install dependencies:
   ```bash
   npm install
   ```

2. Sync web assets to Android:
   ```bash
   npx cap sync
   ```

3. Build the APK:
   ```bash
   cd android
   ./gradlew assembleDebug
   ```

4. Find your APK at:
   ```
   android/app/build/outputs/apk/debug/app-debug.apk
   ```

## Quick Update Workflow
1. Edit your code in `www/` folder
2. Run: `npx cap sync`
3. Run: `cd android && ./gradlew assembleDebug`
4. Install the new APK on your phone

## App Configuration
- **App Name**: Quick Links
- **Package ID**: com.sreejith.quicklinks

## Tech Stack
- HTML5, CSS3, JavaScript
- Capacitor for native Android builds
- LocalStorage for data persistence
# link-web
