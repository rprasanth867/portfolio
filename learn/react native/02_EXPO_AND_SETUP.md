## Expo
- Expo is a framework for react native
- Provides features
  - file-based routing
  - high-quality universal libraries
  - the ability to write plugins that modify native code without having to manage native files
  - You can still add native functionality when necessary
  - Expo tools can be adopted independently
- **Expo app means:** This is a shorthand for describing a React Native app that uses Expo tools
## Project setup

```bash
npx create-expo-app@latest
```

```bash
npx create-expo-app@latest --template default@sdk-54
```

* Install `Expo Go` from playstore for android
* Make sure Expo Go version and sdk version should be same. Otherwise,
  * Install Expo Go of sdk's version (or)
  * Upgrade SDK's version to match with Expo Go

## Folder Structure


```
app -- contains main logic
app.json -- app metadata
```

## Expo Doctor
Expo Doctor is a command-line tool that checks your Expo project for package version mismatches, configuration errors, and dependency compatibility issues

```
npx expo-doctor
```

### Issues I faced

```js
// Issue1: Private method transform
Solution:
Added these into `babel.config.js`
plugins: [
  "@babel/plugin-transform-private-methods",
  "@babel/plugin-transform-private-property-in-object",
  "@babel/plugin-transform-class-properties",
],



// Issue2: DOMException
Solution:
Added these code in index.js file. Make sure DOMException should be handled before any code is executed.

// index.js
import 'react-native-get-random-values';

if (typeof globalThis.DOMException === 'undefined') {
  globalThis.DOMException = class DOMException extends Error {
    constructor(message, name) {
      super(message);
      this.name = name || 'Error';
    }
  };
}

import 'expo-router/entry';

```

---

### Other expo commands:
- expo export --platform web
- expo start
## 1. Development Environments

Development environments are the ways you run and test an Expo / React Native app while developing it.

### Expo Go
- A ready-made Expo mobile app that runs your project.
- Includes a predefined set of native libraries.
- A limited playground and not useful for building production-grade projects
- No custom native build is needed to get started.
- Cannot load arbitrary custom native code.
- Best for learning, demos, and simple prototypes.

**Start:**
```bash
npx expo start --go
```


### Development Build (Development Client)
- A custom native app built for your project.
- Includes `expo-dev-client` and the native modules your app needs.
- Provides a more flexible, reliable, and complete development environment than Expo Go
- Supports custom native libraries and native configuration.
- Connects to Metro during development and supports Fast Refresh.
- Best for professional apps and projects that need native functionality.

**Install and start:**
```bash
npx expo install expo-dev-client
npx expo start --dev-client
```

Build locally when needed:
```bash
npx expo run:android
npx expo run:ios
```


### Expo Web
- Runs supported parts of your React Native app in a web browser.
- Uses React Native Web to render components for the browser.
- Some native modules are not available on web.

**Start:**
```bash
npx expo start --web
```

### Expo Snack
- Browser-based environment for writing and trying React Native code.
- Useful for quick experiments, examples, and sharing small demos.
- Has limitations compared with a full local project, especially for custom native code.

Website: https://snack.expo.dev/
## Continuous Native Generation (CNG)
- Continuous Native Generation (CNG) is a process for building an Expo app where your native projects are generated on-demand from your app.json and package.json, similar to how your node_modules are generated from your package.json
- Using CNG can make upgrading to new versions of React Native much easier
- Generate android and iOS directories using `npx expo prebuild`. Most of the cases, it's not required
## Native builds
> Refer 
> https://docs.expo.dev/develop/development-builds/introduction/

## Development workflow
Refer diagram
> Refer 
> https://docs.expo.dev/workflow/overview/#the-core-development-loop
## EAS (Expo Application Services)
- A suite of hosted services
- Use with Expo and React Native projects to:
  - Build, submit, and update your app
  - Set up automation around all of these processes
  - Collaborate with your team
- Solves a set of problems that require physical resources, such as application servers and CDNs for serving over-the-air (OTA) updates and physical servers for running builds
- It also offers you to run these services on your own infrastructure
## 2. Build & Release Types

Build types describe the native app binary created for a particular purpose.

### Development Build
- A custom app containing the development client.
- Used by developers during day-to-day development.
- Connects to Metro for JavaScript updates and debugging.
- Can include custom native modules.

### Preview Build
- A standalone app intended for internal testing.
- Can be shared with QA, testers, or stakeholders.
- Does not need Metro to run.
- Often configured for internal distribution.

### Production Build
- The release version intended for end users.
- Configured for production services and settings.
- Does not need Metro to run.
- Built for distribution through app stores or other release channels.
## 3. EAS Build

**EAS Build** is Expo's cloud build service. It creates Android and iOS binaries using the build profile you select.

Example `eas.json`:
```json
{
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal"
    },
    "production": {}
  }
}
```

Build commands:
```bash
eas build --profile development --platform android
eas build --profile preview --platform android
eas build --profile production --platform android
```
## Build an APK with EAS

To install your app directly on your Android phone as a standalone `.apk` file, you need to use Expo's **EAS Build** (Expo Application Services) system.

Here is how to set it up and generate your APK step-by-step:

1. **Install EAS CLI and Log In:** Prerequisite.
Open your terminal in your project directory, install the EAS CLI globally, and log into your Expo account.

```bash
npm install -g eas-cli
eas login
```

To verify that you are logged in, run `eas whoami`.


2. **Configure Your Build Profile:** Project Setup.
Initialize EAS in your project directory:

```bash
eas build:configure
```

This creates an `eas.json` file in your root folder. Open `eas.json` and add a preview profile configured for an **APK** (the default profile builds an `.aab` file for the Google Play Store):

```json
{
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "android": {
        "buildType": "apk"
      }
    },
    "production": {}
  }
}
```

To verify if `eas.json` is configured properly, ensure `"buildType": "apk"` is nested under `preview.android`.


3. **Run the APK Build:** Cloud Build.
Start the build using the `preview` profile you just created:

```bash
eas build -p android --profile preview
```

Select **Yes** if prompted to generate an Android Keystore automatically. The build will run on Expo's cloud servers.

To verify if the build succeeded, check the terminal output for a direct **download link** or a **QR code** when the process completes.


4. **Download and Install on Device:** Final Step.
Scan the generated QR code with your phone or open the provided URL directly on your device to download the `.apk` file.

Before opening the installer, ensure your phone allows installations from your browser or file manager (**Settings > Apps > Special app access > Install unknown apps**).

To verify success, launch the app from your phone's app drawer—it should now run independently without needing Expo Go or a development server.


### Build an APK locally

To build the APK directly on your local machine, you have two options:

1. **EAS CLI Local Build:** Uses Expo's build pipeline locally.
2. **Native Android / Gradle Build:** Generates native Android code and compiles via Gradle.

---

### Option 1: EAS Local Build (Recommended)

This mirrors Expo's cloud build process on your local computer using the `--local` flag.

> **Prerequisite:** You must have **Android Studio** installed along with the **Android SDK**, **NDK**, and `ANDROID_HOME` configured in your environment path. *(Note: Windows users must use WSL to run local EAS builds).*

1. **Run Local EAS Command:** In Terminal.
Execute the build command with the `--local` flag pointing to your APK preview profile:

```bash
eas build --platform android --profile preview --local

```


2. **Locate the APK Output:** Verification.
Once compilation finishes, EAS CLI will output the generated `.apk` file directly in your project root or in a generated `dist/` directory.


---

### Option 2: Prebuild & Build via Gradle (No EAS CLI Required)

If you prefer not to run EAS locally, you can export the project to native Android code and build it directly with Gradle.

1. **Generate Native Android Directory:** npx expo prebuild.
Run the prebuild command to create the native `/android` folder from your Expo configuration:

```bash
npx expo prebuild
```


2. **Compile APK via Gradle:** Release Build.
Navigate into the generated `android` folder and build the release APK using the Gradle wrapper:

```bash
cd android
./gradlew assembleRelease
```

*(On Windows Command Prompt, run `gradlew assembleRelease` without `./`)*


3. **Locate the Generated APK:** Verification.
Your compiled APK will be located at:
`android/app/build/outputs/apk/release/app-release.apk`


---

### How to Verify the Build & Install

Connect your Android device to your computer via USB (with **USB Debugging** enabled under Developer Options) and run:

```bash
adb install path/to/your-app.apk
```

To verify success, launch the app directly from your phone's home screen.
## 4. Quick Comparison

| Option | Main purpose | Needs Metro at runtime? |
|---|---|---|
| Expo Go | Learning and simple prototypes | Yes, during local development |
| Development Build | Developing an app with custom native capabilities | Yes, during local development |
| Expo Web | Running supported app code in a browser | Yes, during local development |
| Expo Snack | Quick online experiments | Snack manages the environment |
| Preview Build | Internal testing | No |
| Production Build | End-user release | No |


## 5. Important Commands

| Command | Purpose |
|---|---|
| `npx expo start` | Starts the Metro development server |
| `npx expo start --go` | Targets Expo Go |
| `npx expo start --dev-client` | Targets a Development Build |
| `npx expo start --web` | Starts the web version |
| `npx expo install expo-dev-client` | Adds the development client |
| `npx expo run:android` | Builds and runs Android locally |
| `npx expo run:ios` | Builds and runs iOS locally |
| `eas build --profile development` | Creates a Development Build |
| `eas build --profile preview` | Creates a Preview Build |
| `eas build --profile production` | Creates a Production Build |


## 6. Key Points to Remember

- `npx expo start` starts Metro; it does not itself build a native app.
- Expo CLI normally targets Expo Go when `expo-dev-client` is absent, and a Development Build when it is installed. Use `--go` or `--dev-client` to choose explicitly.
- Expo Go is a prebuilt app with a fixed set of native modules.
- A Development Build is your own native app with the development client and your project's native dependencies.
- Preview and Production builds are standalone binaries; they do not need Metro to run.
- EAS Build is the build service; Development, Preview, and Production are build profiles.
- Changes to JavaScript usually do not require a new native build. Changes to native dependencies or native configuration usually do.

## Official Documentation

- https://docs.expo.dev/develop/development-builds/introduction/
- https://docs.expo.dev/build/introduction/
- https://docs.expo.dev/more/expo-cli/
