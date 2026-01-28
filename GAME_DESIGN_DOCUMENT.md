# Impostor - Game Design Document

## Document Information
- **Project Name:** Impostor
- **Platform:** iOS / Android (Mobile)
- **Document Version:** 1.1
- **Last Updated:** January 28, 2026
- **Game Type:** Social Deduction / Party Game

---

## Table of Contents
1. [Game Overview](#1-game-overview)
2. [Core Gameplay Mechanics](#2-core-gameplay-mechanics)
3. [Game Flow](#3-game-flow)
4. [Player Roles](#4-player-roles)
5. [Win Conditions](#5-win-conditions)
6. [User Interface Design](#6-user-interface-design)
7. [Technical Architecture](#7-technical-architecture)
8. [Multiplayer Implementation](#8-multiplayer-implementation)
9. [Word Database System](#9-word-database-system)
10. [Game Settings](#10-game-settings)
11. [Development Roadmap](#11-development-roadmap)

---

## 1. Game Overview

### 1.1 Concept
Impostor is a mobile social deduction game where players receive secret words and must identify the impostor through conversation. The game combines elements of Mafia and Undercover, creating an engaging party experience for 4-12 players.

### 1.2 Target Audience
- **Primary:** Ages 13-35
- **Secondary:** Casual gamers, party game enthusiasts
- **Platform:** iOS and Android mobile devices
- **Player Count:** 3-12 players (minimum 3 for local play)

### 1.3 Unique Selling Points
- Quick game sessions (5-15 minutes)
- Simple, intuitive interface with green-themed design
- Supports both local (3+ players) and online multiplayer
- No external equipment required
- Cross-platform compatibility

### 1.4 Game Philosophy
- **Accessibility:** Easy to learn, difficult to master
- **Social Interaction:** Encourages conversation and deduction
- **Fairness:** Balanced gameplay with clear rules
- **Engagement:** Fast-paced with minimal downtime

---

## 2. Core Gameplay Mechanics

### 2.1 Word Assignment System

#### 2.1.1 Word Selection
- **Civilian Word:** All non-impostor players receive the same word
- **Impostor Word:** The impostor receives a different, related word
- **Word Pairs:** Pre-defined pairs of related words (e.g., "Apple" vs "Orange", "Doctor" vs "Nurse")

#### 2.1.2 Word Distribution
- **Random Selection:** Words randomly selected from database
- **Category-Based:** Words grouped by categories (Food, Animals, Professions, etc.)
- **Difficulty Levels:** Easy, Medium, Hard word pairs
- **Custom Words:** Option for host to input custom word pairs

#### 2.1.3 Word Reveal
- **Private View:** Each player views their word privately
- **Time Limit:** 10 seconds to view word before hiding
- **One-Time View:** Word cannot be viewed again during the round
- **Confirmation:** Player confirms they've seen their word

### 2.2 Discussion Phase

#### 2.2.1 Structure
- **Duration:** Configurable (default: 3 minutes)
- **Turn-Based:** Players speak in random order
- **Speaking Time:** Each player has 30 seconds maximum
- **Skip Option:** Players can pass their turn

#### 2.2.2 Communication Rules
- **No Direct Questions:** Players cannot ask "What is your word?"
- **Indirect Clues:** Players must describe their word without saying it
- **No Revealing:** Players cannot reveal their word directly
- **Penalty:** Violations result in warnings or disqualification

#### 2.2.3 Discussion Features
- **Timer Display:** Visible countdown for discussion phase
- **Current Speaker Indicator:** Shows whose turn it is
- **Mute/Unmute:** For online play, audio controls
- **Chat System:** Text-based communication option
- **Emote System:** Quick reactions during discussion

### 2.3 Voting Phase

#### 2.3.1 Voting Process
- **Duration:** 30 seconds
- **Anonymous Voting:** Votes are hidden until all cast
- **One Vote Per Player:** Each player votes for one suspect
- **Abstain Option:** Players can choose not to vote
- **Majority Rule:** Player with most votes is eliminated

#### 2.3.2 Voting Results
- **Reveal Phase:** All votes revealed simultaneously
- **Elimination:** Voted-out player is removed from game
- **Role Reveal:** Eliminated player's role is revealed
- **Continue or End:** Game continues if impostor not found

#### 2.3.3 Special Voting Rules
- **Tie Breaker:** In case of tie, random selection among tied players
- **No Vote:** If no votes cast, no elimination occurs
- **Minimum Votes:** At least 50% of players must vote for elimination

---

## 3. Game Flow

### 3.1 Game States

```
┌─────────────────┐
│   Main Menu     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Lobby Setup    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Word Assignment│
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Discussion     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│     Voting      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Result Check   │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
    ▼         ▼
┌────────┐ ┌────────┐
│  Win   │ │ Continue│
│ Screen │ │  Round  │
└────────┘ └────────┘
```

### 3.2 Detailed Flow

#### 3.2.1 Main Menu
- **Play Game:** Start new game
- **How to Play:** Tutorial and rules
- **Settings:** Game configuration
- **About:** Game information

#### 3.2.2 Lobby Setup
- **Host Creation:** Player creates lobby
- **Room Code:** Generated 6-character code
- **Player Join:** Others join via code or QR code
- **Ready System:** Players indicate readiness
- **Start Game:** Host initiates when all ready

#### 3.2.3 Word Assignment
- **Role Selection:** Random impostor assignment
- **Word Distribution:** Words sent to each device
- **View Period:** 10 seconds to view word
- **Confirmation:** All players confirm viewing

#### 3.2.4 Discussion Phase
- **Order Generation:** Random speaking order
- **Timer Start:** Discussion timer begins
- **Turn Management:** Players speak in sequence
- **Timer End:** Discussion phase concludes

#### 3.2.5 Voting Phase
- **Voting Interface:** Player selection screen
- **Vote Submission:** Each player submits vote
- **Vote Collection:** System collects all votes
- **Result Display:** Voting results shown

#### 3.2.6 Result Check
- **Elimination Check:** Determine if impostor eliminated
- **Win Condition Check:** Verify if game should end
- **Continue Decision:** Proceed to next round or end game

### 3.3 Round Structure

#### 3.3.1 Single Round Mode
- One discussion and voting phase
- Impostor found = Civilians win
- Impostor not found = Impostor wins

#### 3.3.2 Multi-Round Mode
- Multiple rounds with score tracking
- Points awarded for correct deductions
- Highest score after set rounds wins

---

## 4. Player Roles

### 4.1 Civilian

#### 4.1.1 Objective
- Identify the impostor through discussion
- Avoid being eliminated
- Help other civilians deduce the impostor

#### 4.1.2 Abilities
- **Word Knowledge:** Knows the civilian word
- **Discussion:** Can describe their word
- **Voting:** Can vote to eliminate suspects
- **Observation:** Can analyze others' descriptions

#### 4.1.3 Strategy
- Provide vague but accurate descriptions
- Listen for inconsistencies in others' descriptions
- Note who seems uncertain or overly specific
- Collaborate with other civilians

### 4.2 Impostor

#### 4.2.1 Objective
- Blend in with civilians
- Avoid being identified
- Guess the civilian word through context

#### 4.2.2 Abilities
- **Word Knowledge:** Knows the impostor word (different from civilians)
- **Blending:** Must pretend to know civilian word
- **Deduction:** Can try to guess civilian word from descriptions
- **Misdirection:** Can provide misleading clues

#### 4.2.3 Strategy
- Listen carefully to civilian descriptions
- Provide generic descriptions that could fit either word
- Ask indirect questions to gather information
- Avoid being too specific or too vague

### 4.3 Role Assignment

#### 4.3.1 Random Selection
- **Algorithm:** Cryptographically secure random selection
- **Fair Distribution:** Equal probability for all players
- **Host Option:** Host can optionally assign roles

#### 4.3.2 Role Ratios
| Players | Impostors | Civilians |
|---------|-----------|-----------|
| 3       | 1         | 2         |
| 4-5     | 1         | 3-4       |
| 6-8     | 1-2       | 4-6       |
| 9-12    | 2-3       | 6-10      |

---

## 5. Win Conditions

### 5.1 Civilian Victory

#### 5.1.1 Primary Condition
- Impostor is eliminated during voting phase

#### 5.1.2 Secondary Conditions
- Impostor fails to guess civilian word (optional rule)
- All civilians survive until time limit (optional mode)

#### 5.1.3 Victory Rewards
- **Points:** Awarded based on performance
- **Achievements:** Unlockable badges
- **Statistics:** Tracked in player profile

### 5.2 Impostor Victory

#### 5.2.1 Primary Condition
- Impostor survives voting phase
- Impostor correctly guesses civilian word (optional rule)

#### 5.2.2 Secondary Conditions
- Majority of civilians eliminated (multi-round mode)
- Time limit reached without impostor identification

#### 5.2.3 Victory Rewards
- **Points:** Higher points for successful deception
- **Achievements:** Special impostor achievements
- **Statistics:** Tracked in player profile

### 5.3 Scoring System

#### 5.3.1 Civilian Scoring
- **Correct Vote:** +10 points
- **Survival Bonus:** +5 points
- **Quick Detection:** +5 bonus for early identification
- **Helpful Clues:** +3 points for valuable contributions

#### 5.3.2 Impostor Scoring
- **Survival:** +15 points
- **Successful Deception:** +10 points
- **Word Guess:** +10 bonus points
- **No Votes Received:** +5 bonus points

---

## 6. User Interface Design

### 6.1 Design Principles

#### 6.1.1 Visual Style
- **Theme:** Modern, clean, slightly mysterious
- **Color Palette:** Dark background with green dominant accent colors
  - Primary: Emerald Green (#10B981)
  - Secondary: Forest Green (#059669)
  - Accent: Lime Green (#84CC16)
  - Background: Dark charcoal (#1F2937)
  - Text: Off-white (#F9FAFB)
  - Success: Bright Green (#22C55E)
  - Warning: Amber (#F59E0B)
  - Error: Red (#EF4444)
- **Typography:** Sans-serif, highly readable
- **Iconography:** Simple, intuitive icons

#### 6.1.2 UX Guidelines
- **Minimal Taps:** Maximum 2-3 taps for any action
- **Clear Feedback:** Visual and haptic feedback for all actions
- **Progress Indication:** Clear progress bars and timers
- **Accessibility:** Support for larger text and high contrast

### 6.2 Screen Designs

#### 6.2.1 Main Menu Screen
```
┌─────────────────────────┐
│      IMPOSTOR           │
│                         │
│    [Play Game]          │
│    [How to Play]        │
│    [Settings]           │
│    [About]              │
│                         │
│  Version 1.0            │
└─────────────────────────┘
```

#### 6.2.2 Lobby Screen
```
┌─────────────────────────┐
│  Lobby: ABC123          │
│                         │
│  Players: 3/12          │
│  ┌─────────────────┐   │
│  │ 👤 Player 1 ✓   │   │
│  │ 👤 Player 2 ✓   │   │
│  │ 👤 Player 3 ✓   │   │
│  │ + Add Player    │   │
│  └─────────────────┘   │
│                         │
│  [Start Game]           │
│  [Share Code]           │
└─────────────────────────┘
```

#### 6.2.3 Word Reveal Screen
```
┌─────────────────────────┐
│  Your Word:             │
│                         │
│  ┌─────────────────┐   │
│  │                 │   │
│  │    [WORD]       │   │
│  │                 │   │
│  └─────────────────┘   │
│                         │
│  Time: 10s             │
│                         │
│  [I've Seen It]        │
└─────────────────────────┘
```

#### 6.2.4 Discussion Screen
```
┌─────────────────────────┐
│  Discussion: 2:15       │
│                         │
│  Current: Player 3      │
│  ┌─────────────────┐   │
│  │                 │   │
│  │  [Speaking...]  │   │
│  │                 │   │
│  └─────────────────┘   │
│                         │
│  Queue:                 │
│  1. Player 1            │
│  2. Player 2            │
│                         │
│  [Skip Turn]            │
└─────────────────────────┘
```

#### 6.2.5 Voting Screen
```
┌─────────────────────────┐
│  Vote for Impostor     │
│  Time: 25s             │
│                         │
│  ┌─────────────────┐   │
│  │  👤 Player 1     │   │
│  └─────────────────┘   │
│  ┌─────────────────┐   │
│  │  👤 Player 2     │   │
│  └─────────────────┘   │
│  ┌─────────────────┐   │
│  │  👤 Player 3     │   │
│  └─────────────────┘   │
│                         │
│  [Abstain]             │
└─────────────────────────┘
```

#### 6.2.6 Results Screen
```
┌─────────────────────────┐
│  Voting Results         │
│                         │
│  Player 3: 2 votes      │
│  Player 1: 1 vote       │
│  Player 2: 0 votes      │
│                         │
│  Player 3 was:          │
│  ┌─────────────────┐   │
│  │   IMPOSTOR!     │   │
│  └─────────────────┘   │
│                         │
│  Civilians Win! 🎉     │
│                         │
│  [Play Again]          │
│  [Main Menu]           │
└─────────────────────────┘
```

### 6.3 UI Components

#### 6.3.1 Buttons
- **Primary:** Large, prominent action buttons
- **Secondary:** Smaller, less critical actions
- **Icon Buttons:** Quick actions with icons
- **States:** Normal, pressed, disabled

#### 6.3.2 Cards
- **Player Cards:** Display player information
- **Word Cards:** Show word during reveal
- **Result Cards:** Display game outcomes

#### 6.3.3 Timers
- **Circular Progress:** Visual countdown
- **Digital Display:** Precise time remaining
- **Color Changes:** Yellow at 50%, red at 25%

#### 6.3.4 Notifications
- **Toast Messages:** Brief status updates
- **Modal Dialogs:** Important information
- **In-Game Alerts:** Time warnings, turn changes

---

## 7. Technical Architecture

### 7.1 Technology Stack

#### 7.1.1 Mobile Framework
- **Cross-Platform:** React Native or Flutter
- **Rationale:** Single codebase for iOS and Android
- **Alternative:** Native development (Swift/Kotlin) for optimal performance

#### 7.1.2 Backend Services
- **Real-Time Communication:** WebSocket or Firebase Realtime Database
- **Authentication:** Firebase Auth or custom JWT
- **Database:** Firebase Firestore or PostgreSQL
- **Push Notifications:** Firebase Cloud Messaging

#### 7.1.3 Development Tools
- **Version Control:** Git
- **CI/CD:** GitHub Actions or Bitrise
- **Testing:** Jest, Detox (E2E)
- **Analytics:** Firebase Analytics

### 7.2 System Architecture

#### 7.2.1 Client-Server Model
```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Client 1  │────▶│   Server    │◀────│   Client 2  │
│  (Mobile)   │     │  (Backend)  │     │  (Mobile)   │
└─────────────┘     └─────────────┘     └─────────────┘
       │                   │                   │
       └───────────────────┴───────────────────┘
                    WebSocket Connection
```

#### 7.2.2 Local Multiplayer Architecture
```
┌─────────────┐
│   Host      │
│  (Mobile)   │
└──────┬──────┘
       │
       │ WiFi Direct / Bluetooth
       │
┌──────┴──────┐
│   Client    │
│  (Mobile)   │
└─────────────┘
```

### 7.3 Data Models

#### 7.3.1 Game State
```typescript
interface GameState {
  gameId: string;
  status: 'lobby' | 'word_assignment' | 'discussion' | 'voting' | 'ended';
  players: Player[];
  currentRound: number;
  maxRounds: number;
  settings: GameSettings;
  words: WordPair;
  currentSpeaker?: string;
  discussionEndTime: number;
  votingEndTime: number;
}
```

#### 7.3.2 Player
```typescript
interface Player {
  id: string;
  name: string;
  role: 'civilian' | 'impostor';
  word: string;
  isReady: boolean;
  isEliminated: boolean;
  score: number;
  hasSeenWord: boolean;
}
```

#### 7.3.3 Word Pair
```typescript
interface WordPair {
  civilianWord: string;
  impostorWord: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
}
```

#### 7.3.4 Vote
```typescript
interface Vote {
  voterId: string;
  targetId: string;
  timestamp: number;
}
```

### 7.4 Network Protocols

#### 7.4.1 WebSocket Events
- **join_game:** Player joins lobby
- **leave_game:** Player leaves game
- **start_game:** Host starts game
- **word_assigned:** Word sent to player
- **word_confirmed:** Player confirms viewing word
- **discussion_start:** Discussion phase begins
- **speaker_change:** Next speaker's turn
- **discussion_end:** Discussion phase ends
- **vote_cast:** Player submits vote
- **voting_complete:** All votes collected
- **game_end:** Game concludes
- **player_eliminated:** Player removed from game

#### 7.4.2 REST API Endpoints
- **POST /api/games:** Create new game
- **GET /api/games/:id:** Get game state
- **POST /api/games/:id/join:** Join existing game
- **POST /api/games/:id/leave:** Leave game
- **POST /api/games/:id/start:** Start game
- **POST /api/games/:id/vote:** Submit vote

### 7.5 Security Considerations

#### 7.5.1 Data Protection
- **Encrypted Communication:** TLS/SSL for all network traffic
- **Secure Storage:** Encrypted local storage for sensitive data
- **Word Privacy:** Words never transmitted in plaintext after assignment

#### 7.5.2 Anti-Cheating Measures
- **Server-Side Validation:** All game state validated on server
- **Timestamp Verification:** Prevent timing manipulation
- **Rate Limiting:** Prevent spam and abuse
- **Device Fingerprinting:** Detect multiple accounts

---

## 8. Multiplayer Implementation

### 8.1 Local Multiplayer

#### 8.1.1 Connection Methods
- **WiFi Direct:** Direct device-to-device connection
- **Bluetooth:** Alternative for nearby devices
- **Local Network:** Same WiFi network communication

#### 8.1.1.1 Player Requirements
- **Minimum Players:** 3 players required for local play
- **Maximum Players:** Up to 12 players supported
- **Device Requirements:** Each player needs a mobile device

#### 8.1.2 Local Game Flow
1. **Host Setup:** Host creates local game
2. **Discovery:** Other devices discover host
3. **Connection:** Players connect to host
4. **Game Play:** Host manages game state
5. **Synchronization:** Real-time state updates

#### 8.1.3 Advantages
- **Low Latency:** Direct connection
- **No Internet Required:** Works offline
- **Privacy:** No data leaves local network
- **Cost:** No server costs
- **Flexible Player Count:** Supports 3-12 players for local play

### 8.2 Online Multiplayer

#### 8.2.1 Connection Methods
- **Room Codes:** 6-character alphanumeric codes
- **QR Codes:** Quick join via camera scan
- **Friend Invites:** Direct invitation links
- **Matchmaking:** Random player matching (optional)

#### 8.2.2 Online Game Flow
1. **Lobby Creation:** Host creates online lobby
2. **Room Code Generation:** Unique code generated
3. **Player Join:** Players join via code
4. **Server Connection:** All connect to game server
5. **Game Play:** Server manages game state
6. **Synchronization:** Real-time updates via WebSocket

#### 8.2.3 Advantages
- **Remote Play:** Play with anyone, anywhere
- **Scalability:** Support many concurrent games
- **Persistence:** Game state saved on server
- **Features:** Enable online features (leaderboards, etc.)

### 8.3 Hybrid Approach

#### 8.3.1 Seamless Switching
- **Auto-Detection:** Detect local vs online players
- **Fallback:** Online if local unavailable
- **Unified Experience:** Same UI for both modes

#### 8.3.2 Implementation
```typescript
interface ConnectionManager {
  detectConnectionType(): 'local' | 'online';
  establishConnection(): Promise<Connection>;
  handleReconnection(): void;
  switchMode(newMode: 'local' | 'online'): void;
}
```

---

## 9. Word Database System

### 9.1 Word Categories

#### 9.1.1 Primary Categories
- **Food:** Apple/Orange, Pizza/Burger, Cake/Pie
- **Animals:** Cat/Dog, Lion/Tiger, Eagle/Hawk
- **Professions:** Doctor/Nurse, Teacher/Professor, Chef/Cook
- **Objects:** Chair/Table, Phone/Tablet, Car/Truck
- **Nature:** Mountain/Hill, River/Lake, Forest/Jungle
- **Sports:** Soccer/Football, Basketball/Volleyball, Tennis/Badminton

#### 9.1.2 Secondary Categories
- **Technology:** Computer/Laptop, Phone/Tablet, Watch/Clock
- **Clothing:** Shirt/T-Shirt, Pants/Jeans, Dress/Skirt
- **Music:** Guitar/Piano, Violin/Cello, Drum/Trumpet
- **Travel:** Plane/Train, Car/Bus, Boat/Ship
- **Weather:** Rain/Snow, Wind/Storm, Sun/Moon

### 9.2 Word Pair Structure

#### 9.2.1 Relationship Types
- **Synonyms:** Similar meaning words
- **Related:** Conceptually connected words
- **Category Members:** Same category, different items
- **Opposites:** Antonymous words (advanced)

#### 9.2.2 Difficulty Levels

**Easy:**
- Obvious relationships
- Common words
- Clear distinctions
- Example: Apple/Orange

**Medium:**
- Less obvious relationships
- Moderate vocabulary
- Some overlap possible
- Example: Doctor/Nurse

**Hard:**
- Subtle relationships
- Advanced vocabulary
- High ambiguity
- Example: Philosopher/Scientist

### 9.3 Database Schema

#### 9.3.1 Word Pair Entry
```typescript
interface WordPairEntry {
  id: string;
  civilianWord: string;
  impostorWord: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  relationship: string;
  usageCount: number;
  lastUsed: Date;
  rating: number; // 1-5 stars
}
```

#### 9.3.2 Category
```typescript
interface Category {
  id: string;
  name: string;
  description: string;
  wordPairs: string[]; // Array of word pair IDs
  difficulty: 'easy' | 'medium' | 'hard' | 'mixed';
}
```

### 9.4 Word Selection Algorithm

#### 9.4.1 Selection Criteria
- **Category Preference:** Based on player settings
- **Difficulty Matching:** Adjust to player skill level
- **Variety:** Avoid repeating words recently used
- **Rating:** Prefer higher-rated word pairs

#### 9.4.2 Algorithm Pseudocode
```
function selectWordPair(settings, playerHistory):
  availablePairs = getAllWordPairs()
  
  // Filter by category
  if settings.category != 'random':
    availablePairs = filterByCategory(availablePairs, settings.category)
  
  // Filter by difficulty
  availablePairs = filterByDifficulty(availablePairs, settings.difficulty)
  
  // Remove recently used words
  availablePairs = removeRecentlyUsed(availablePairs, playerHistory)
  
  // Sort by rating
  availablePairs = sortByRating(availablePairs, descending)
  
  // Random selection from top candidates
  candidates = availablePairs[0:10]
  return randomSelect(candidates)
```

### 9.5 Custom Words

#### 9.5.1 User-Created Words
- **Host Input:** Host can create custom word pairs
- **Validation:** Check for appropriateness and uniqueness
- **Storage:** Saved locally or in cloud (optional)
- **Sharing:** Option to share custom word packs

#### 9.5.2 Community Words (Future Feature)
- **Submission:** Users can submit word pairs
- **Moderation:** Community voting and moderation
- **Rating:** Quality rating system
- **Featured:** Highlight best community words

---

## 10. Game Settings

### 10.1 Host Settings

#### 10.1.1 Game Configuration
- **Player Count:** Minimum 3, Maximum 12 (3+ for local play)
- **Impostor Count:** Auto or manual selection
- **Round Count:** 1-5 rounds
- **Game Mode:** Single round or multi-round

#### 10.1.2 Timing Settings
- **Word View Time:** 5-30 seconds (default: 10)
- **Discussion Time:** 1-10 minutes (default: 3)
- **Voting Time:** 15-60 seconds (default: 30)
- **Speaking Time:** 15-60 seconds per player (default: 30)

#### 10.1.3 Word Settings
- **Category:** Random or specific category
- **Difficulty:** Easy, Medium, Hard, or Mixed
- **Custom Words:** Enable/disable custom words
- **Word Reveal:** Show/hide word after viewing

### 10.2 Player Settings

#### 10.2.1 Account Settings
- **Username:** Display name
- **Avatar:** Profile picture
- **Language:** Interface language
- **Notifications:** Push notification preferences

#### 10.2.2 Accessibility Settings
- **Text Size:** Small, Medium, Large
- **High Contrast:** Enable/disable
- **Sound Effects:** Volume control
- **Haptic Feedback:** Enable/disable
- **Color Blind Mode:** Color adjustments

#### 10.2.3 Privacy Settings
- **Online Status:** Show/hide online status
- **Game History:** Save/clear game history
- **Statistics:** Track/reset statistics
- **Data Sharing:** Opt-in for analytics

### 10.3 Default Settings

#### 10.3.1 Recommended Defaults
```typescript
const defaultSettings = {
  playerCount: 3, // Minimum for local play
  impostorCount: 1,
  roundCount: 1,
  wordViewTime: 10,
  discussionTime: 180, // 3 minutes
  votingTime: 30,
  speakingTime: 30,
  category: 'random',
  difficulty: 'medium',
  customWords: false,
  soundEffects: true,
  hapticFeedback: true
};
```

---

## 11. Development Roadmap

### 11.1 Phase 1: Foundation (Weeks 1-4)

#### 11.1.1 Week 1-2: Project Setup
- [ ] Set up development environment
- [ ] Initialize React Native/Flutter project
- [ ] Configure build tools (iOS/Android)
- [ ] Set up version control (Git)
- [ ] Create project structure

#### 11.1.2 Week 3-4: Core Infrastructure
- [ ] Implement basic UI framework
- [ ] Set up navigation system
- [ ] Create base components
- [ ] Implement state management
- [ ] Set up backend infrastructure

### 11.2 Phase 2: Core Gameplay (Weeks 5-8)

#### 11.2.1 Week 5-6: Game Logic
- [ ] Implement word assignment system
- [ ] Create game state management
- [ ] Implement role assignment algorithm
- [ ] Build timer system
- [ ] Create turn management system

#### 11.2.2 Week 7-8: Game Flow
- [ ] Implement lobby system
- [ ] Create discussion phase logic
- [ ] Build voting system
- [ ] Implement win condition checking
- [ ] Create result display system

### 11.3 Phase 3: Multiplayer (Weeks 9-12)

#### 11.3.1 Week 9-10: Local Multiplayer
- [ ] Implement WiFi Direct/Bluetooth
- [ ] Create local lobby system
- [ ] Build local game synchronization
- [ ] Test local multiplayer functionality

#### 11.3.2 Week 11-12: Online Multiplayer
- [ ] Set up WebSocket server
- [ ] Implement online lobby system
- [ ] Create real-time synchronization
- [ ] Build reconnection handling
- [ ] Test online multiplayer functionality

### 11.4 Phase 4: UI/UX Polish (Weeks 13-16)

#### 11.4.1 Week 13-14: UI Enhancement
- [ ] Refine all screens
- [ ] Implement animations
- [ ] Add sound effects
- [ ] Create visual feedback
- [ ] Optimize for different screen sizes

#### 11.4.2 Week 15-16: UX Improvements
- [ ] Improve onboarding flow
- [ ] Add tutorial system
- [ ] Implement accessibility features
- [ ] Optimize performance
- [ ] User testing and feedback

### 11.5 Phase 5: Content & Features (Weeks 17-20)

#### 11.5.1 Week 17-18: Word Database
- [ ] Create initial word database
- [ ] Implement word selection algorithm
- [ ] Add category system
- [ ] Create difficulty levels
- [ ] Add custom word feature

#### 11.5.2 Week 19-20: Additional Features
- [ ] Implement settings system
- [ ] Create statistics tracking
- [ ] Add achievement system
- [ ] Build profile system
- [ ] Implement game history

### 11.6 Phase 6: Testing & Launch (Weeks 21-24)

#### 11.6.1 Week 21-22: Testing
- [ ] Unit testing
- [ ] Integration testing
- [ ] E2E testing
- [ ] Performance testing
- [ ] Security testing

#### 11.6.2 Week 23-24: Launch Preparation
- [ ] Beta testing
- [ ] Bug fixes
- [ ] App Store submission preparation
- [ ] Marketing materials
- [ ] Launch

### 11.7 Post-Launch (Ongoing)

#### 11.7.1 Maintenance
- [ ] Bug fixes and patches
- [ ] Performance optimization
- [ ] Security updates
- [ ] Server maintenance

#### 11.7.2 Content Updates
- [ ] New word packs
- [ ] New categories
- [ ] Seasonal content
- [ ] Community features

#### 11.7.3 Feature Expansion
- [ ] Voice chat integration
- [ ] Video chat support
- [ ] Advanced statistics
- [ ] Tournament mode
- [ ] Social features

---

## 12. Appendix

### 12.1 Glossary

- **Civilian:** Non-impostor player who knows the common word
- **Impostor:** Player who receives a different word and must blend in
- **Word Pair:** Two related words, one for civilians and one for impostor
- **Discussion Phase:** Period where players describe their words
- **Voting Phase:** Period where players vote to eliminate a suspect
- **Lobby:** Waiting area where players join before game starts
- **Room Code:** Unique code used to join an online game

### 12.2 References

- **Similar Games:** Mafia, Werewolf, Undercover, Spyfall
- **Design Inspiration:** Social deduction game mechanics
- **Technical References:** React Native documentation, Firebase docs

### 12.3 Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.1 | 2026-01-28 | Updated to support 3+ players for local play, changed theme to green dominant |
| 1.0 | 2026-01-28 | Initial game design document |

---

## Document End

*This game design document is a living document and will be updated throughout the development process as features are refined and new requirements emerge.*

**Version 1.1 Updates:**
- Updated player count to support 3+ players for local multiplayer
- Changed color theme to green dominant (Emerald Green, Forest Green, Lime Green)
- Updated all UI screen mockups to reflect 3-player minimum
- Updated role ratios table to include 3-player configuration
- Updated default settings to reflect minimum 3 players
