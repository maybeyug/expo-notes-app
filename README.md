# Note App UI - React Native (Expo)

![alt text](assets/images/Presentation.png)

A simple and clean Notes App UI built using React Native and Expo.

This project was created as a UI practice assignment to improve understanding of:

- React Native core components
- Mobile layout building
- Responsive UI design
- Dark / Light theme handling
- Input handling
- Keyboard management
- Clean styling practices

---

# Features

## View 1 – Notes Listing Screen

The notes listing screen includes:

- Notes displayed using `FlatList`
- Search bar using `TextInput`
- Individual note cards wrapped with `Pressable`
- Note card details:
  - Title
  - Short content preview
  - Date / timestamp
- Dark mode and Light mode toggle
- Responsive spacing and typography
- Clean card-based layout

---

## View 2 – Note Editor Screen

The note editor screen includes:

- Note title input field
- Multiline note content input
- `KeyboardAvoidingView` implementation
- Keyboard dismiss handling
- Header section using `ImageBackground`
- Save button using `Pressable`
- Back button using `Pressable`

---

# Tech Stack

- React Native
- Expo
- JavaScript
- React Hooks

---

# Components & APIs Used

## Core Components

- `View`
- `Text`
- `FlatList`
- `TextInput`
- `Pressable`
- `ImageBackground`
- `KeyboardAvoidingView`
- `SafeAreaView`
- `StatusBar`

---

## Hooks Used

- `useState`
- `useColorScheme`
- `useWindowDimensions`

---

# UI & Styling Focus

This project focuses heavily on:

- Clean mobile UI structure
- Consistent spacing
- Responsive layouts
- Readable typography
- Dark/Light theme adaptation
- Proper visual hierarchy

---

# Project Goal

The main goal of this project was to practice building realistic mobile application interfaces using only React Native core concepts without relying on external UI libraries.

---

# Installation

Clone the repository:

```bash
git clone https://github.com/maybeyug/expo-notes-app.git
```

Install dependencies:

```bash
npm install
```

Run the Expo project:

```bash
npx expo start
```

---

# Screens Included

- Notes Listing Screen
- Note Editor Screen

---