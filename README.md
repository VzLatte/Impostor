# Impostor - Mobile Game

A social deduction game for iOS and Android where players receive secret words and must identify the impostor through conversation.

## Features

- **Single Player Mode**: Play against AI opponents
- **3-12 Players**: Flexible player count (minimum 3 for local play)
- **Word Categories**: 12+ categories including Food, Animals, Professions, and more
- **Difficulty Levels**: Easy, Medium, and Hard word pairs
- **Green Theme**: Modern, clean interface with green dominant color palette
- **Core Gameplay**:
  - Word assignment system
  - Discussion phase with turn-based speaking
  - Voting phase with anonymous voting
  - Win conditions for both civilians and impostor

## Tech Stack

- **Framework**: React Native
- **Language**: TypeScript
- **Navigation**: React Navigation
- **State Management**: React Hooks (useState, useEffect)
- **Styling**: React Native StyleSheet

## Project Structure

```
Impostor/
├── src/
│   ├── screens/           # Screen components
│   │   ├── MainMenu.tsx
│   │   ├── Lobby.tsx
│   │   ├── WordReveal.tsx
│   │   ├── Discussion.tsx
│   │   ├── Voting.tsx
│   │   └── Results.tsx
│   ├── constants/         # Constants and configuration
│   │   ├── theme.ts      # Color palette and styling
│   │   ├── words.ts      # Word database
│   │   └── settings.ts   # Default settings
│   ├── types/            # TypeScript type definitions
│   │   └── navigation.ts
│   ├── utils/            # Utility functions
│   │   └── gameLogic.ts  # Game logic and AI
│   └── App.tsx          # Main app component
├── package.json
├── tsconfig.json
├── babel.config.js
├── app.json
└── index.js
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Installation

1. Install dependencies:
```bash
npm install
```

2. For iOS, install pods:
```bash
cd ios
pod install
cd ..
```

### Running the App

#### iOS
```bash
npm run ios
```

#### Android
```bash
npm run android
```

#### Start Metro Bundler
```bash
npm start
```

## Game Flow

1. **Main Menu**: Choose to play, view rules, or access settings
2. **Lobby**: Configure game settings (players, category, difficulty)
3. **Word Reveal**: View your secret word (10 seconds)
4. **Discussion**: Players take turns describing their words (3 minutes)
5. **Voting**: Vote for who you think is the impostor (30 seconds)
6. **Results**: See who won and voting breakdown

## Game Rules

### Objective
- **Civilians**: Identify and eliminate the impostor
- **Impostor**: Blend in and avoid being identified

### Gameplay
1. All players receive a word (civilians get the same word, impostor gets a different word)
2. Players take turns describing their word without saying it directly
3. After discussion, players vote for who they think is the impostor
4. The player with the most votes is eliminated
5. If the impostor is eliminated, civilians win
6. If a civilian is eliminated, the game continues

### Win Conditions
- **Civilians Win**: Impostor is eliminated during voting
- **Impostor Wins**: Survives the voting phase

## Color Palette

- **Primary**: Emerald Green (#10B981)
- **Secondary**: Forest Green (#059669)
- **Accent**: Lime Green (#84CC16)
- **Background**: Dark Charcoal (#1F2937)
- **Text**: Off-white (#F9FAFB)

## Future Enhancements

- [ ] Multiplayer support (local and online)
- [ ] Voice chat integration
- [ ] Player profiles and statistics
- [ ] Achievements system
- [ ] Custom word packs
- [ ] Tournament mode
- [ ] Social features (friends, leaderboards)

## License

This project is created for entertainment purposes.

## Version

Current Version: 1.0.0
