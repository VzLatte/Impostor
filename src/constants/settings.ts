import {GameSettings} from '../types/navigation';

export const DefaultSettings: GameSettings = {
  playerCount: 3, // Minimum for local play
  impostorCount: 1,
  roundCount: 1,
  wordViewTime: 10, // seconds
  discussionTime: 180, // 3 minutes
  votingTime: 30, // seconds
  speakingTime: 30, // seconds per player
  category: 'All',
  difficulty: 'medium',
};

export const AI_NAMES = [
  'Alex',
  'Jordan',
  'Taylor',
  'Morgan',
  'Casey',
  'Riley',
  'Jamie',
  'Quinn',
  'Avery',
  'Peyton',
  'Cameron',
  'Blake',
];
