# Chef's Menu App

## Description
Chef's Menu App is a React Native mobile application built with Expo, designed to help chefs manage and display their menus. The app allows users to view, filter, add, edit, and detail dishes in a user-friendly interface. It utilizes React Navigation for seamless screen transitions and Formik with Yup for form handling and validation.

## Features
- **Splash Screen**: Initial loading screen for the app.
- **Home Screen**: Main dashboard displaying menu options.
- **Chef Menu Screen**: View the list of dishes prepared by the chef.
- **Filter Screen**: Filter dishes based on various criteria.
- **Dish Detail Screen**: Detailed view of a selected dish.
- **Add/Edit Dish Screen**: Functionality to add new dishes or edit existing ones.
- **Persistent Storage**: Uses AsyncStorage for data persistence.
- **Image Picker**: Integrated image selection for dishes.

## Installation
1. Ensure you have Node.js and npm installed.
2. Install Expo CLI globally: `npm install -g @expo/cli`
3. Clone the repository and navigate to the project directory.
4. Install dependencies: `npm install`
5. Start the development server: `npm start`
6. Run on desired platform: `npm run android`, `npm run ios`, or `npm run web`

## Usage
- Launch the app on your device or emulator.
- Navigate through the screens using the bottom tabs or stack navigation.
- Add new dishes via the Add/Edit screen, including selecting images.
- Filter and view dish details as needed.

## Changelog
### Version 1.0.0 (Initial Release)
- Added basic app structure with React Native and Expo.
- Implemented navigation using React Navigation.
- Created screens: Splash, Home, Chef Menu, Filter, Dish Detail, Add/Edit Dish.
- Integrated form handling with Formik and Yup.
- Added image picker functionality.
- Set up context for state management.
- Configured AsyncStorage for data persistence.

## References
- Facebook. (2023). *React Native*. Retrieved from https://reactnative.dev/
- Expo. (2023). *Expo Documentation*. Retrieved from https://docs.expo.dev/
- React Navigation. (2023). *React Navigation Documentation*. Retrieved from https://reactnavigation.org/
- Formik. (2023). *Formik Documentation*. Retrieved from https://formik.org/
- Yup. (2023). *Yup Validation Library*. Retrieved from https://github.com/jquense/yup
- React Native Async Storage. (2023). *Async Storage Documentation*. Retrieved from https://github.com/react-native-async-storage/async-storage
- React Native Image Picker. (2023). *Image Picker Library*. Retrieved from https://github.com/react-native-image-picker/react-native-image-picker
