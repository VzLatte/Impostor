import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Animated,
} from 'react-native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RouteProp} from '@react-navigation/native';
import {RootStackParamList, Player} from '../types/navigation';
import {Colors, Spacing, BorderRadius, Typography, Shadows} from '../constants/theme';
import {generateAIDescription} from '../utils/gameLogic';

type DiscussionProps = {
  navigation: StackNavigationProp<RootStackParamList, 'Discussion'>;
  route: RouteProp<RootStackParamList, 'Discussion'>;
};

const Discussion: React.FC<DiscussionProps> = ({navigation, route}) => {
  const {players, currentSpeakerIndex, discussionTime} = route.params;
  const [timeLeft, setTimeLeft] = useState(discussionTime);
  const [currentSpeaker, setCurrentSpeaker] = useState(currentSpeakerIndex);
  const [descriptions, setDescriptions] = useState<Record<string, string>>({});
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    // Generate AI descriptions
    const newDescriptions: Record<string, string> = {};
    players.forEach(player => {
      if (player.isAI) {
        newDescriptions[player.id] = generateAIDescription(player);
      }
    });
    setDescriptions(newDescriptions);

    // Timer for discussion
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleEndDiscussion();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleNextSpeaker = () => {
    if (currentSpeaker < players.length - 1) {
      setCurrentSpeaker(prev => prev + 1);
    } else {
      handleEndDiscussion();
    }
  };

  const handleEndDiscussion = () => {
    navigation.navigate('Voting', {
      players,
      votingTime: 30,
    });
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentPlayer = players[currentSpeaker];
  const isCurrentPlayerAI = currentPlayer?.isAI;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Discussion</Text>
        <View style={styles.timerContainer}>
          <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
        </View>
      </View>

      <ScrollView style={styles.content}>
        {/* Current Speaker */}
        <View style={styles.currentSpeakerCard}>
          <Text style={styles.currentSpeakerLabel}>Current Speaker</Text>
          <View style={styles.speakerInfo}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {currentPlayer?.name.charAt(0).toUpperCase()}
              </Text>
            </View>
            <View style={styles.speakerDetails}>
              <Text style={styles.speakerName}>{currentPlayer?.name}</Text>
              <Text style={styles.speakerRole}>
                {currentPlayer?.role === 'impostor' ? '???' : 'Civilian'}
              </Text>
            </View>
          </View>
        </View>

        {/* Description Display */}
        <View style={styles.descriptionCard}>
          {isCurrentPlayerAI ? (
            <Text style={styles.descriptionText}>
              {descriptions[currentPlayer?.id || '']}
            </Text>
          ) : (
            <View style={styles.playerTurnContainer}>
              <Text style={styles.playerTurnText}>Your turn to speak!</Text>
              <Text style={styles.playerTurnHint}>
                Describe your word without saying it directly
              </Text>
            </View>
          )}
        </View>

        {/* Queue */}
        <View style={styles.queueContainer}>
          <Text style={styles.queueLabel}>Speaking Order</Text>
          {players.map((player, index) => (
            <View
              key={player.id}
              style={[
                styles.queueItem,
                index === currentSpeaker && styles.queueItemActive,
                index < currentSpeaker && styles.queueItemCompleted,
              ]}>
              <View style={styles.queueNumber}>
                <Text style={styles.queueNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.queueName}>{player.name}</Text>
              {index < currentSpeaker && (
                <Text style={styles.queueCheck}>✓</Text>
              )}
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleNextSpeaker}>
          <Text style={styles.nextButtonText}>
            {currentSpeaker < players.length - 1 ? 'Next Speaker' : 'End Discussion'}
          </Text>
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
  content: {
    flex: 1,
    padding: Spacing.lg,
  },
  currentSpeakerCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    ...Shadows.md,
  },
  currentSpeakerLabel: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
    textTransform: 'uppercase',
  },
  speakerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  avatarText: {
    ...Typography.h2,
    color: Colors.text,
    fontWeight: 'bold',
  },
  speakerDetails: {
    flex: 1,
  },
  speakerName: {
    ...Typography.h3,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  speakerRole: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  descriptionCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    minHeight: 120,
    justifyContent: 'center',
    ...Shadows.md,
  },
  descriptionText: {
    ...Typography.body,
    color: Colors.text,
    lineHeight: 28,
  },
  playerTurnContainer: {
    alignItems: 'center',
  },
  playerTurnText: {
    ...Typography.h3,
    color: Colors.primary,
    marginBottom: Spacing.sm,
  },
  playerTurnHint: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  queueContainer: {
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    ...Shadows.md,
  },
  queueLabel: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
    textTransform: 'uppercase',
  },
  queueItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  queueItemActive: {
    backgroundColor: Colors.inputBackground,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.sm,
  },
  queueItemCompleted: {
    opacity: 0.5,
  },
  queueNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.inputBackground,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  queueNumberText: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    fontWeight: 'bold',
  },
  queueName: {
    ...Typography.body,
    color: Colors.text,
    flex: 1,
  },
  queueCheck: {
    ...Typography.h3,
    color: Colors.success,
  },
  footer: {
    padding: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  nextButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    ...Shadows.md,
  },
  nextButtonText: {
    ...Typography.h3,
    color: Colors.text,
    fontWeight: 'bold',
  },
});

export default Discussion;
