export type RootStackParamList = {
  MainMenu: undefined;
  Lobby: undefined;
  WordReveal: {
    word: string;
    role: 'civilian' | 'impostor';
  };
  Discussion: {
    players: Player[];
    currentSpeakerIndex: number;
    discussionTime: number;
  };
  Voting: {
    players: Player[];
    votingTime: number;
  };
  Results: {
    winner: 'civilian' | 'impostor';
    eliminatedPlayer?: Player;
    votes: Vote[];
  };
};

export type Player = {
  id: string;
  name: string;
  role: 'civilian' | 'impostor';
  word: string;
  isEliminated: boolean;
  isAI: boolean;
  hasSeenWord: boolean;
};

export type Vote = {
  voterId: string;
  targetId: string;
};

export type WordPair = {
  civilianWord: string;
  impostorWord: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
};

export type GameSettings = {
  playerCount: number;
  impostorCount: number;
  roundCount: number;
  wordViewTime: number;
  discussionTime: number;
  votingTime: number;
  speakingTime: number;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
};
