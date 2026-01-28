import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RouteProp} from '@react-navigation/native';
import {RootStackParamList, Player, Vote} from '../types/navigation';
import {Colors, Spacing, BorderRadius, Typography, Shadows} from '../constants/theme';
import {generateAIVote, calculateVotingResults, checkWinCondition} from '../utils/gameLogic';

type VotingProps = {
  navigation: StackNavigationProp<RootStackParamList, 'Voting'>;
  route: RouteProp<RootStackParamList, 'Voting'>;
};

const Voting: React.FC<VotingProps> = ({navigation, route}) => {
  const {players, votingTime} = route.params;
  const [timeLeft, setTimeLeft] = useState(votingTime);
  const [selectedPlayer, setSelectedPlayer] = useState<string | null>(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [aiVotes, setAiVotes] = useState<Vote[]>([]);

  useEffect(() => {
    // Generate AI votes
    const votes: Vote[] = [];
    players.forEach(player => {
      if (player.isAI && !player.isEliminated) {
        const targetId = generateAIVote(player, players, []);
        if (targetId) {
          votes.push({
            voterId: player.id,
            targetId,
          });
        }
      }
    });
    setAiVotes(votes);

    // Timer for voting
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitVote();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handlePlayerSelect = (playerId: string) => {
    if (!hasVoted) {
      setSelectedPlayer(playerId);
    }
  };

  const handleSubmitVote = () => {
    if (!hasVoted && selectedPlayer) {
      setHasVoted(true);

      // Add human vote
      const allVotes = [
        ...aiVotes,
        {voterId: 'human', targetId: selectedPlayer},
      ];

      // Calculate results
      const {eliminatedPlayer, voteCounts} = calculateVotingResults(allVotes, players);

      // Check win condition
      const winner = checkWinCondition(players, eliminatedPlayer);

      // Navigate to results
      setTimeout(() => {
        navigation.navigate('Results', {
          winner: winner === 'continue' ? 'civilian' : winner,
          eliminatedPlayer: eliminatedPlayer || undefined,
          votes: allVotes,
        });
      }, 1000);
    }
  };

  const handleAbstain = () => {
    if (!hasVoted) {
      setHasVoted(true);

      // Use only AI votes
      const {eliminatedPlayer, voteCounts} = calculateVotingResults(aiVotes, players);

      // Check win condition
      const winner = checkWinCondition(players, eliminatedPlayer);

      // Navigate to results
      setTimeout(() => {
        navigation.navigate('Results', {
          winner: winner === 'continue' ? 'civilian' : winner,
          eliminatedPlayer: eliminatedPlayer || undefined,
          votes: aiVotes,
        });
      }, 1000);
    }
  };

  const eligiblePlayers = players.filter(p => !p.isEliminated && p.id !== 'human');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Vote for Impostor</Text>
        <View style={styles.timerContainer}>
          <Text
            style={[
              styles.timerText,
              timeLeft <= 10 && styles.timerTextUrgent,
            ]}>
            {timeLeft}s
          </Text>
        </View>
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.instruction}>
          Select the player you think is the impostor
        </Text>

        <View style={styles.playersList}>
          {eligiblePlayers.map(player => (
            <TouchableOpacity
              key={player.id}
              style={[
                styles.playerCard,
                selectedPlayer === player.id && styles.playerCardSelected,
              ]}
              onPress={() => handlePlayerSelect(player.id)}
              disabled={hasVoted}>
              <View style={styles.playerAvatar}>
                <Text style={styles.avatarText}>
                  {player.name.charAt(0).toUpperCase()}
                </Text>
              </View>
              <Text style={styles.playerName}>{player.name}</Text>
              {selectedPlayer === player.id && (
                <View style={styles.checkmark}>
                  <Text style={styles.checkmarkText}>✓</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.voteButton,
            (!selectedPlayer || hasVoted) && styles.voteButtonDisabled,
          ]}
          onPress={handleSubmitVote}
          disabled={!selectedPlayer || hasVoted}>
          <Text style={styles.voteButtonText}>
            {hasVoted ? 'Vote Submitted' : 'Submit Vote'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.abstainButton, hasVoted && styles.abstainButtonDisabled]}
          onPress={handleAbstain}
          disabled={hasVoted}>
          <Text style={styles.abstainButtonText}>Abstain</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  title: {
    ...Typography.h2,
    color: Colors.text,
  },
  timerContainer: {
    backgroundColor: Colors.cardBackground,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  timerText: {
    ...Typography.h3,
    color: Colors.primary,
    fontWeight: 'bold',
  },
  timerTextUrgent: {
    color: Colors.error,
  },
  content: {
    flex: 1,
    padding: Spacing.lg,
  },
  instruction: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  playersList: {
    gap: Spacing.md,
  },
  playerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    ...Shadows.sm,
  },
  playerCardSelected: {
    backgroundColor: Colors.inputBackground,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  playerAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  avatarText: {
    ...Typography.h3,
    color: Colors.text,
    fontWeight: 'bold',
  },
  playerName: {
    ...Typography.body,
    color: Colors.text,
    flex: 1,
  },
  checkmark: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    ...Typography.h3,
    color: Colors.text,
    fontWeight: 'bold',
  },
  footer: {
    padding: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: Spacing.md,
  },
  voteButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    ...Shadows.md,
  },
  voteButtonDisabled: {
    backgroundColor: Colors.inputBackground,
    opacity: 0.5,
  },
  voteButtonText: {
    ...Typography.h3,
    color: Colors.text,
    fontWeight: 'bold',
  },
  abstainButton: {
    backgroundColor: Colors.cardBackground,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  abstainButtonDisabled: {
    opacity: 0.5,
  },
  abstainButtonText: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
});

export default Voting;
