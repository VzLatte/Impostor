import React from 'react';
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

type ResultsProps = {
  navigation: StackNavigationProp<RootStackParamList, 'Results'>;
  route: RouteProp<RootStackParamList, 'Results'>;
};

const Results: React.FC<ResultsProps> = ({navigation, route}) => {
  const {winner, eliminatedPlayer, votes} = route.params;

  const handlePlayAgain = () => {
    navigation.navigate('Lobby');
  };

  const handleMainMenu = () => {
    navigation.navigate('MainMenu');
  };

  const getVoteCount = (playerId: string): number => {
    return votes.filter(v => v.targetId === playerId).length;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Winner Announcement */}
        <View style={styles.winnerCard}>
          <Text style={styles.winnerLabel}>Game Over</Text>
          <Text
            style={[
              styles.winnerText,
              winner === 'civilian' ? styles.winnerCivilian : styles.winnerImpostor,
            ]}>
            {winner === 'civilian' ? 'Civilians Win!' : 'Impostor Wins!'}
          </Text>
          <Text style={styles.winnerEmoji}>
            {winner === 'civilian' ? '🎉' : '🎭'}
          </Text>
        </View>

        {/* Eliminated Player */}
        {eliminatedPlayer && (
          <View style={styles.eliminatedCard}>
            <Text style={styles.eliminatedLabel}>Eliminated Player</Text>
            <View style={styles.eliminatedPlayerInfo}>
              <View style={styles.eliminatedAvatar}>
                <Text style={styles.eliminatedAvatarText}>
                  {eliminatedPlayer.name.charAt(0).toUpperCase()}
                </Text>
              </View>
              <View style={styles.eliminatedDetails}>
                <Text style={styles.eliminatedName}>{eliminatedPlayer.name}</Text>
                <Text
                  style={[
                    styles.eliminatedRole,
                    eliminatedPlayer.role === 'impostor'
                      ? styles.eliminatedImpostor
                      : styles.eliminatedCivilian,
                  ]}>
                  {eliminatedPlayer.role.toUpperCase()}
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* Voting Results */}
        <View style={styles.votingCard}>
          <Text style={styles.votingLabel}>Voting Results</Text>
          {votes.map((vote, index) => {
            const voterName = vote.voterId === 'human' ? 'You' : `AI ${vote.voterId.split('-')[1]}`;
            const targetName = vote.targetId === 'human' ? 'You' : `AI ${vote.targetId.split('-')[1]}`;
            return (
              <View key={index} style={styles.voteItem}>
                <Text style={styles.voterName}>{voterName}</Text>
                <Text style={styles.voteArrow}>→</Text>
                <Text style={styles.targetName}>{targetName}</Text>
              </View>
            );
          })}
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handlePlayAgain}>
            <Text style={styles.primaryButtonText}>Play Again</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={handleMainMenu}>
            <Text style={styles.secondaryButtonText}>Main Menu</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    padding: Spacing.lg,
  },
  winnerCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    marginBottom: Spacing.lg,
    ...Shadows.lg,
  },
  winnerLabel: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
    textTransform: 'uppercase',
  },
  winnerText: {
    ...Typography.h1,
    fontWeight: 'bold',
    marginBottom: Spacing.md,
    textAlign: 'center',
  },
  winnerCivilian: {
    color: Colors.success,
  },
  winnerImpostor: {
    color: Colors.error,
  },
  winnerEmoji: {
    fontSize: 64,
  },
  eliminatedCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    ...Shadows.md,
  },
  eliminatedLabel: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
    textTransform: 'uppercase',
  },
  eliminatedPlayerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eliminatedAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.inputBackground,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  eliminatedAvatarText: {
    ...Typography.h2,
    color: Colors.text,
    fontWeight: 'bold',
  },
  eliminatedDetails: {
    flex: 1,
  },
  eliminatedName: {
    ...Typography.h3,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  eliminatedRole: {
    ...Typography.bodySmall,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  eliminatedImpostor: {
    color: Colors.error,
  },
  eliminatedCivilian: {
    color: Colors.success,
  },
  votingCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    ...Shadows.md,
  },
  votingLabel: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
    textTransform: 'uppercase',
  },
  voteItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  voterName: {
    ...Typography.body,
    color: Colors.text,
    flex: 1,
  },
  voteArrow: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginHorizontal: Spacing.md,
  },
  targetName: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: 'bold',
    flex: 1,
  },
  buttonContainer: {
    gap: Spacing.md,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    ...Shadows.md,
  },
  primaryButtonText: {
    ...Typography.h3,
    color: Colors.text,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: Colors.cardBackground,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  secondaryButtonText: {
    ...Typography.body,
    color: Colors.text,
  },
});

export default Results;
