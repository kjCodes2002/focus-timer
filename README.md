# Focus Timer

A minimal and effective **Focus Timer** built with **React Native**. This app helps you manage your time by allowing you to set custom countdowns for your focus sessions.

## Features

-   **Customizable Timer**: Set any duration in minutes.
-   **Visual Feedback**:
    -   **Dark Mode**: Default dark background (`#121212`) for focus.
    -   **Completion Indicator**: Background turns light green (`#d4edda`) when the timer ends.
-   **Simple Controls**: Easy-to-use Start and Reset buttons.
-   **Cross-Platform**: Runs on both iOS and Android.

## Prerequisites

Before starting, ensure you have the following installed:

-   **Node.js**: `>= 18` is recommended.
-   **Watchman**: `brew install watchman` (macOS).
-   **JDK**: JDK 17 (recommended for React Native 0.73+).
-   **Android Studio** & **Android SDK**.
-   **Xcode** (for iOS development on macOS).
-   **CocoaPods**: `sudo gem install cocoapods` (for iOS).

For detailed setup instructions, refer to the [React Native Environment Setup](https://reactnative.dev/docs/environment-setup).

## Getting Started

### 1. Install Dependencies

First, install the project dependencies:

```sh
# Using npm
npm install

# OR using Yarn
yarn install
```

### 2. Install iOS Dependencies (macOS only)

```sh
cd ios
bundle install
bundle exec pod install
cd ..
```

### 3. Start Metro

Start the Metro bundler:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

### 4. Run the App

Open a new terminal tab and run the app on a simulator or device:

#### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

#### iOS

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

## Usage

1.  **Enter Time**: Input the desired focus duration in minutes.
2.  **Start**: Tap the "Start" button to begin the countdown.
3.  **Focus**: The timer will count down. The background remains dark (`#121212`) to minimize distractions.
4.  **Complete**: When the timer hits 0:00, the background turns light green (`#d4edda`) to signal completion.
5.  **Reset**: Tap "Reset" to stop the timer and reset it to 0.

## Troubleshooting

If you encounter issues, try the following:

1.  **Clear Watchman watches**: `watchman watch-del-all`
2.  **Clean Android build**: `cd android && ./gradlew clean && cd ..`
3.  **Clean iOS build**: `cd ios && rm -rf build && cd ..`
4.  **Reinstall node_modules**: `rm -rf node_modules && npm install`
5.  **Reset Metro cache**: `npm start -- --reset-cache`

For more help, see the [React Native Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

## Learn More

- [React Native Website](https://reactnative.dev)
- [React Native GitHub](https://github.com/facebook/react-native)
