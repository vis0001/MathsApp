# 🧮 MathsApp for Kids

A fun and engaging math learning app for kids that works on **Android**, **iOS**, **Tablet**, and **Web**.

## ✨ Features

- **4 Operations**: Addition ➕, Subtraction ➖, Multiplication ✖️, Division ➗
- **4 Difficulty Levels** per operation:
  - ⭐ **Easy** – 1-digit numbers
  - ⭐⭐ **Medium** – 2-digit numbers (no carry/borrow)
  - ⭐⭐⭐ **Hard** – 2-digit numbers with carry/borrow
  - ⭐⭐⭐⭐ **Expert** – 3-digit numbers
- **⏱ 60-Second Timer** – race against the clock!
- **🏆 Personal Best Scores** – tracks best score per operation & difficulty
- **📊 Score History** – view all your past game results
- **🔥 Streak Counter** – encouraging messages for consecutive correct answers
- **📱 Tablet-Responsive** – optimized layouts for phones and tablets
- **🌐 Web Support** – play in any browser

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- For Android: Android Studio or Expo Go app
- For iOS: Xcode (macOS) or Expo Go app

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm start
```

### Running on Different Platforms

```bash
# Android
npm run android

# iOS (requires macOS)
npm run ios

# Web browser
npm run web
```

## 🏗️ Project Structure

```
MathsApp/
├── App.tsx                     # Root component & navigation
├── src/
│   ├── types/index.ts          # TypeScript type definitions
│   ├── constants/index.ts      # Colors, labels, game config
│   ├── utils/
│   │   ├── questionGenerator.ts # Math question generation
│   │   └── storage.ts          # AsyncStorage score persistence
│   ├── components/
│   │   ├── NumberPad.tsx       # Custom number input pad
│   │   ├── Timer.tsx           # Countdown timer with progress bar
│   │   ├── FeedbackAnimation.tsx # Correct/wrong animations
│   │   └── StarRating.tsx      # Star rating display
│   └── screens/
│       ├── HomeScreen.tsx      # Welcome & player name entry
│       ├── MenuScreen.tsx      # Operation & difficulty selection
│       ├── GameScreen.tsx      # Main game screen
│       ├── ResultsScreen.tsx   # Score & personal best display
│       └── LeaderboardScreen.tsx # All-time best scores & history
```

## 🎮 How to Play

1. **Enter your name** on the home screen
2. **Choose an operation** (Addition, Subtraction, Multiplication, or Division)
3. **Pick a difficulty level**
4. Answer as many questions as you can in **60 seconds**!
5. See your score and compare it to your **personal best**
6. View all your records on the **Leaderboard**

## 🛠️ Technology Stack

- **React Native** with **Expo** – cross-platform mobile & web
- **TypeScript** – type-safe code
- **AsyncStorage** – local score persistence
- **React Native Animated API** – smooth animations
