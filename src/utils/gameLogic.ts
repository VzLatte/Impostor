import {Player, WordPair, Vote} from '../types/navigation';
import {WordDatabase} from '../constants/words';
import {AI_NAMES} from '../constants/settings';

/**
 * Select a random word pair based on category and difficulty
 */
export const selectWordPair = (
  category: string,
  difficulty: 'easy' | 'medium' | 'hard',
): WordPair => {
  let filteredWords = WordDatabase;

  // Filter by category
  if (category !== 'All') {
    filteredWords = filteredWords.filter(word => word.category === category);
  }

  // Filter by difficulty
  filteredWords = filteredWords.filter(word => word.difficulty === difficulty);

  // If no words match, use all words
  if (filteredWords.length === 0) {
    filteredWords = WordDatabase;
  }

  // Select random word pair
  const randomIndex = Math.floor(Math.random() * filteredWords.length);
  return filteredWords[randomIndex];
};

/**
 * Assign roles and words to players
 */
export const assignRolesAndWords = (
  playerCount: number,
  impostorCount: number,
  wordPair: WordPair,
): Player[] => {
  const players: Player[] = [];

  // Create human player
  const isHumanImpostor = Math.random() < impostorCount / playerCount;
  players.push({
    id: 'human',
    name: 'You',
    role: isHumanImpostor ? 'impostor' : 'civilian',
    word: isHumanImpostor ? wordPair.impostorWord : wordPair.civilianWord,
    isEliminated: false,
    isAI: false,
    hasSeenWord: false,
  });

  // Calculate remaining impostors
  const remainingImpostors = isHumanImpostor ? impostorCount - 1 : impostorCount;

  // Create AI players
  const aiPlayerCount = playerCount - 1;
  const aiNames = [...AI_NAMES].sort(() => Math.random() - 0.5).slice(0, aiPlayerCount);

  for (let i = 0; i < aiPlayerCount; i++) {
    const isImpostor = i < remainingImpostors;
    players.push({
      id: `ai-${i}`,
      name: aiNames[i],
      role: isImpostor ? 'impostor' : 'civilian',
      word: isImpostor ? wordPair.impostorWord : wordPair.civilianWord,
      isEliminated: false,
      isAI: true,
      hasSeenWord: false,
    });
  }

  // Shuffle players
  return players.sort(() => Math.random() - 0.5);
};

/**
 * Generate AI description based on their word and role
 */
export const generateAIDescription = (player: Player): string => {
  const descriptions: Record<string, string[]> = {
    // Food
    Apple: [
      'It\'s a fruit that\'s often red or green',
      'You can eat it raw or cook it',
      'It grows on trees and is crunchy',
      'An apple a day keeps the doctor away',
    ],
    Orange: [
      'It\'s a citrus fruit that\'s orange',
      'You can peel it and eat the segments',
      'It\'s full of vitamin C',
      'You can make juice from it',
    ],
    Pizza: [
      'It\'s a savory dish with dough and toppings',
      'It\'s often baked in an oven',
      'You can add cheese, meat, or vegetables',
      'It\'s usually round and sliced into pieces',
    ],
    Burger: [
      'It\'s a sandwich with a meat patty',
      'It\'s often served with fries',
      'You can add cheese, lettuce, and tomatoes',
      'It\'s a popular fast food item',
    ],
    // Animals
    Cat: [
      'It\'s a small furry pet that meows',
      'It likes to chase mice and birds',
      'It can be independent and aloof',
      'It has whiskers and a long tail',
    ],
    Dog: [
      'It\'s a loyal pet that barks',
      'It likes to play fetch and go for walks',
      'It comes in many breeds and sizes',
      'It\'s known as man\'s best friend',
    ],
    Lion: [
      'It\'s a large wild cat',
      'It\'s known as the king of the jungle',
      'The male has a majestic mane',
      'It lives in Africa and hunts in groups',
    ],
    Tiger: [
      'It\'s a large wild cat with stripes',
      'It\'s an excellent swimmer',
      'It\'s native to Asia',
      'It\'s known for its strength and agility',
    ],
    // Professions
    Doctor: [
      'They work in hospitals or clinics',
      'They diagnose and treat illnesses',
      'They wear white coats',
      'They go to medical school for many years',
    ],
    Nurse: [
      'They work in hospitals or clinics',
      'They provide patient care and support',
      'They wear scrubs',
      'They assist doctors and monitor patients',
    ],
    Teacher: [
      'They work in schools',
      'They educate students',
      'They prepare lessons and grade assignments',
      'They help students learn and grow',
    ],
    Professor: [
      'They work in universities',
      'They teach college students',
      'They often conduct research',
      'They have advanced degrees in their field',
    ],
    // Objects
    Chair: [
      'It\'s a piece of furniture for sitting',
      'It usually has four legs',
      'It can have a back and armrests',
      'You use it at a desk or table',
    ],
    Table: [
      'It\'s a piece of furniture with a flat top',
      'It\'s used for eating or working',
      'It usually has legs or a pedestal',
      'You can put things on it',
    ],
    Phone: [
      'It\'s a device for communication',
      'You can make calls and send messages',
      'It\'s portable and fits in your pocket',
      'Modern ones have touchscreens',
    ],
    Tablet: [
      'It\'s a portable computing device',
      'It has a touchscreen interface',
      'It\'s larger than a phone but smaller than a laptop',
      'You can use it for reading, browsing, and entertainment',
    ],
    // Nature
    Mountain: [
      'It\'s a large landform that rises above the surrounding land',
      'It has a peak or summit',
      'It can be covered in snow at the top',
      'People climb them for adventure',
    ],
    Hill: [
      'It\'s a raised area of land',
      'It\'s smaller than a mountain',
      'It has a rounded top',
      'You can walk or run up it easily',
    ],
    River: [
      'It\'s a flowing body of fresh water',
      'It flows from higher to lower ground',
      'It empties into a lake, sea, or ocean',
      'Fish live in it',
    ],
    Lake: [
      'It\'s a body of fresh water surrounded by land',
      'It\'s larger than a pond',
      'It can be natural or man-made',
      'People swim and boat in it',
    ],
    // Sports
    Soccer: [
      'It\'s a team sport played with a ball',
      'Players use their feet to move the ball',
      'Each team has 11 players',
      'The goal is to score in the opponent\'s net',
    ],
    Basketball: [
      'It\'s a team sport played with a ball',
      'Players shoot the ball into a hoop',
      'Each team has 5 players on the court',
      'Dribbling and passing are key skills',
    ],
    // Technology
    Computer: [
      'It\'s an electronic device for processing data',
      'You can use it for work, entertainment, and communication',
      'It has a keyboard, mouse, and monitor',
      'It runs software and applications',
    ],
    Laptop: [
      'It\'s a portable computer',
      'It has a built-in keyboard and screen',
      'You can fold it for easy transport',
      'It runs on battery or can be plugged in',
    ],
    // Clothing
    Shirt: [
      'It\'s a garment for the upper body',
      'It has sleeves and a collar',
      'You button or zip it up the front',
      'It\'s worn under jackets or alone',
    ],
    Pants: [
      'It\'s a garment for the lower body',
      'It has two separate leg sections',
      'You wear it with a belt or drawstring',
      'It comes in various styles like jeans or slacks',
    ],
  };

  const wordDescriptions = descriptions[player.word] || [
    'It\'s something you might use every day',
    'It can be found in many places',
    'It has various uses',
    'People interact with it regularly',
  ];

  // Select random description
  return wordDescriptions[Math.floor(Math.random() * wordDescriptions.length)];
};

/**
 * Generate AI vote based on game state
 */
export const generateAIVote = (
  voter: Player,
  players: Player[],
  discussionHistory: {playerId: string; description: string}[],
): string => {
  // If voter is impostor, vote for a random civilian
  if (voter.role === 'impostor') {
    const civilians = players.filter(p => p.role === 'civilian' && !p.isEliminated);
    if (civilians.length > 0) {
      const target = civilians[Math.floor(Math.random() * civilians.length)];
      return target.id;
    }
  }

  // If voter is civilian, vote based on discussion
  const suspiciousPlayers = players.filter(p => p.role === 'impostor' && !p.isEliminated);
  if (suspiciousPlayers.length > 0) {
    // 70% chance to vote for impostor, 30% random
    if (Math.random() < 0.7) {
      const target = suspiciousPlayers[Math.floor(Math.random() * suspiciousPlayers.length)];
      return target.id;
    }
  }

  // Random vote
  const eligiblePlayers = players.filter(p => p.id !== voter.id && !p.isEliminated);
  if (eligiblePlayers.length > 0) {
    const target = eligiblePlayers[Math.floor(Math.random() * eligiblePlayers.length)];
    return target.id;
  }

  return '';
};

/**
 * Calculate voting results
 */
export const calculateVotingResults = (votes: Vote[], players: Player[]): {eliminatedPlayer: Player | null; voteCounts: Record<string, number>} => {
  const voteCounts: Record<string, number> = {};
  
  // Initialize vote counts
  players.forEach(player => {
    voteCounts[player.id] = 0;
  });

  // Count votes
  votes.forEach(vote => {
    if (voteCounts[vote.targetId] !== undefined) {
      voteCounts[vote.targetId]++;
    }
  });

  // Find player with most votes
  let maxVotes = 0;
  let eliminatedPlayerId: string | null = null;

  Object.entries(voteCounts).forEach(([playerId, count]) => {
    if (count > maxVotes) {
      maxVotes = count;
      eliminatedPlayerId = playerId;
    }
  });

  const eliminatedPlayer = eliminatedPlayerId ? players.find(p => p.id === eliminatedPlayerId) || null : null;

  return {eliminatedPlayer, voteCounts};
};

/**
 * Check win conditions
 */
export const checkWinCondition = (players: Player[], eliminatedPlayer: Player | null): 'civilian' | 'impostor' | 'continue' => {
  if (!eliminatedPlayer) {
    return 'continue';
  }

  // If impostor is eliminated, civilians win
  if (eliminatedPlayer.role === 'impostor') {
    return 'civilian';
  }

  // If civilian is eliminated, check if impostor wins
  const impostors = players.filter(p => p.role === 'impostor' && !p.isEliminated);
  const civilians = players.filter(p => p.role === 'civilian' && !p.isEliminated);

  if (impostors.length >= civilians.length) {
    return 'impostor';
  }

  return 'continue';
};
