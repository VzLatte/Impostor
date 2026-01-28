import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Animated,
} from 'react-native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RouteProp} from '@react-navigation/native';
import {RootStackParamList} from '../types/navigation';
import {Colors, Spacing, BorderRadius, Typography, Shadows} from '../constants/theme';

type WordRevealProps = {
  navigation: StackNavigationProp<RootStackParamList, 'WordReveal'>;
  route: RouteProp<RootStackParamList, 'WordReveal'>;
};

const WordReveal: React.FC<WordRevealProps> = ({navigation, route}) => {
  const {word, role} = route.params;
  const [timeLeft, setTimeLeft] = useState(10);
  const [showWord, setShowWord] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    // Fade in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();

    // Countdown timer
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleContinue();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleContinue = () => {
    // Store game state (in a real app, this would use AsyncStorage or Context)
    // For now, we'll navigate to Discussion with mock data
    navigation.navigate('Discussion', {
      players: [], // This would be populated from game state
      currentSpeakerIndex: 0,
      discussionTime: 180,
    });
  };

  const handleTapToReveal = () => {
    setShowWord(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={[styles.content, {opacity: fadeAnim}]}>
        <View style={styles.header}>
          <Text style={styles.title}>Your Word</Text>
          <Text style={styles.roleText}>
            You are:{' '}
            <Text
              style={[
                styles.roleValue,
                role === 'impostor' ? styles.roleImpostor : styles.roleCivilian,
              ]}>
              {role.toUpperCase()}
            </Text>
          </Text>
        </View>

        <View style={styles.wordContainer}>
          {!showWord ? (
            <TouchableOpacity
              style={styles.hiddenWordCard}
              onPress={handleTapToReveal}>
              <Text style={styles.tapText}>Tap to reveal</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.wordCard}>
              <Text style={styles.wordText}>{word}</Text>
            </View>
          )}
        </View>

        <View style={styles.timerContainer}>
          <View style={styles.timerCircle}>
            <Text style={styles.timerText}>{timeLeft}</Text>
          </View>
          <Text style={styles.timerLabel}>seconds</Text>
        </View>

        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleContinue}>
          <Text style={styles.continueButtonText}>I've Seen It</Text>
        </TouchableOpacity>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.xxl,
  },
  title: {
    ...Typography.h1,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  roleText: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  roleValue: {
    fontWeight: 'bold',
  },
  roleImpostor: {
    color: Colors.error,
  },
  roleCivilian: {
    color: Colors.success,
  },
  wordContainer: {
    marginBottom: Spacing.xxl,
  },
  hiddenWordCard: {
    width: 280,
    height: 200,
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.xl,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.border,
    ...Shadows.lg,
  },
  tapText: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  wordCard: {
    width: 280,
    height: 200,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.xl,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.lg,
  },
  wordText: {
    ...Typography.h1,
    color: Colors.text,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingHorizontal: Spacing.md,
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: Spacing.xxl,
  },
  timerCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.cardBackground,
    borderWidth: 4,
    borderColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  timerText: {
    ...Typography.h1,
    color: Colors.text,
    fontWeight: 'bold',
  },
  timerLabel: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
  },
  continueButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.lg,
    ...Shadows.md,
  },
  continueButtonText: {
    ...Typography.h3,
    color: Colors.text,
    fontWeight: 'bold',
  },
});

export default WordReveal;
