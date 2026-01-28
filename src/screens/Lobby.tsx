import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  TextInput,
} from 'react-native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList, Player} from '../types/navigation';
import {Colors, Spacing, BorderRadius, Typography, Shadows} from '../constants/theme';
import {DefaultSettings} from '../constants/settings';
import {selectWordPair, assignRolesAndWords} from '../utils/gameLogic';

type LobbyProps = {
  navigation: StackNavigationProp<RootStackParamList, 'Lobby'>;
};

const Lobby: React.FC<LobbyProps> = ({navigation}) => {
  const [playerCount, setPlayerCount] = useState(DefaultSettings.playerCount);
  const [category, setCategory] = useState(DefaultSettings.category);
  const [difficulty, setDifficulty] = useState(DefaultSettings.difficulty);
  const [isReady, setIsReady] = useState(false);

  const handleStartGame = () => {
    // Select word pair
    const wordPair = selectWordPair(category, difficulty);

    // Assign roles and words
    const players = assignRolesAndWords(playerCount, 1, wordPair);

    // Find human player
    const humanPlayer = players.find(p => !p.isAI);

    if (humanPlayer) {
      navigation.navigate('WordReveal', {
        word: humanPlayer.word,
        role: humanPlayer.role,
      });
    }
  };

  const incrementPlayerCount = () => {
    if (playerCount < 12) {
      setPlayerCount(playerCount + 1);
    }
  };

  const decrementPlayerCount = () => {
    if (playerCount > 3) {
      setPlayerCount(playerCount - 1);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Game Setup</Text>
          <Text style={styles.subtitle}>Configure your game</Text>
        </View>

        <View style={styles.settingsContainer}>
          {/* Player Count */}
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Players</Text>
            <View style={styles.counterContainer}>
              <TouchableOpacity
                style={styles.counterButton}
                onPress={decrementPlayerCount}>
                <Text style={styles.counterButtonText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.counterValue}>{playerCount}</Text>
              <TouchableOpacity
                style={styles.counterButton}
                onPress={incrementPlayerCount}>
                <Text style={styles.counterButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Category */}
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Category</Text>
            <View style={styles.categoryContainer}>
              {['All', 'Food', 'Animals', 'Professions', 'Objects', 'Nature'].map(cat => (
                <TouchableOpacity
                  key={cat}
                  style={[
                    styles.categoryButton,
                    category === cat && styles.categoryButtonActive,
                  ]}
                  onPress={() => setCategory(cat)}>
                  <Text
                    style={[
                      styles.categoryButtonText,
                      category === cat && styles.categoryButtonTextActive,
                    ]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Difficulty */}
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Difficulty</Text>
            <View style={styles.difficultyContainer}>
              {['easy', 'medium', 'hard'].map(diff => (
                <TouchableOpacity
                  key={diff}
                  style={[
                    styles.difficultyButton,
                    difficulty === diff && styles.difficultyButtonActive,
                  ]}
                  onPress={() => setDifficulty(diff as 'easy' | 'medium' | 'hard')}>
                  <Text
                    style={[
                      styles.difficultyButtonText,
                      difficulty === diff && styles.difficultyButtonTextActive,
                    ]}>
                    {diff.charAt(0).toUpperCase() + diff.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Players Preview */}
        <View style={styles.playersPreview}>
          <Text style={styles.previewTitle}>Players</Text>
          <View style={styles.playerList}>
            <View style={styles.playerCard}>
              <Text style={styles.playerName}>You</Text>
              <Text style={styles.playerStatus}>Ready</Text>
            </View>
            {Array.from({length: playerCount - 1}).map((_, index) => (
              <View key={index} style={styles.playerCard}>
                <Text style={styles.playerName}>AI Player {index + 1}</Text>
                <Text style={styles.playerStatus}>Ready</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleStartGame}>
            <Text style={styles.primaryButtonText}>Start Game</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => navigation.goBack()}>
            <Text style={styles.secondaryButtonText}>Back</Text>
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
  header: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  title: {
    ...Typography.h2,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  settingsContainer: {
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    ...Shadows.md,
  },
  settingRow: {
    marginBottom: Spacing.lg,
  },
  settingLabel: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.inputBackground,
    borderRadius: BorderRadius.md,
    padding: Spacing.sm,
  },
  counterButton: {
    backgroundColor: Colors.primary,
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterButtonText: {
    ...Typography.h2,
    color: Colors.text,
    fontWeight: 'bold',
  },
  counterValue: {
    ...Typography.h3,
    color: Colors.text,
    fontWeight: 'bold',
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  categoryButton: {
    backgroundColor: Colors.inputBackground,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  categoryButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  categoryButtonText: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  categoryButtonTextActive: {
    color: Colors.text,
    fontWeight: '600',
  },
  difficultyContainer: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  difficultyButton: {
    flex: 1,
    backgroundColor: Colors.inputBackground,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  difficultyButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  difficultyButtonText: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  difficultyButtonTextActive: {
    color: Colors.text,
    fontWeight: '600',
  },
  playersPreview: {
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    ...Shadows.md,
  },
  previewTitle: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  playerList: {
    gap: Spacing.sm,
  },
  playerCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.inputBackground,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  playerName: {
    ...Typography.body,
    color: Colors.text,
  },
  playerStatus: {
    ...Typography.bodySmall,
    color: Colors.success,
    fontWeight: '600',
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

export default Lobby;
