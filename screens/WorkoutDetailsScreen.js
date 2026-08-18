import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, typography } from '../styles/theme';

export default function WorkoutDetailsScreen({ route }) {
  const { workout } = route.params;
  const [isDone, setIsDone] = useState(false);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <Image source={{ uri: workout.image }} style={styles.heroImage} />

      <View style={styles.body}>
        <Text style={styles.title}>{workout.title}</Text>
        <Text style={styles.categoryBadge}>{workout.category}</Text>

        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Ionicons name="time" size={20} color={colors.primary} />
            <Text style={styles.statValue}>{workout.duration}</Text>
            <Text style={styles.statLabel}>Duration</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Ionicons name="flame" size={20} color={colors.primary} />
            <Text style={styles.statValue}>{workout.calories}</Text>
            <Text style={styles.statLabel}>Burn</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Ionicons name="fitness" size={20} color={colors.primary} />
            <Text style={styles.statValue}>{workout.intensity}</Text>
            <Text style={styles.statLabel}>Level</Text>
          </View>
        </View>

        <Text style={styles.sectionHeader}>Overview</Text>
        <Text style={styles.descriptionText}>{workout.description}</Text>

        <TouchableOpacity
          style={[styles.actionButton, isDone ? styles.actionButtonDone : styles.actionButtonInitial]}
          onPress={() => setIsDone(!isDone)}
          activeOpacity={0.8}
        >
          <Ionicons
            name={isDone ? 'checkmark-circle' : 'play'}
            size={20}
            color="#FFFFFF"
            style={{ marginRight: 8 }}
          />
          <Text style={styles.actionButtonText}>
            {isDone ? 'Completed' : 'Start Workout'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  heroImage: {
    width: '100%',
    height: 240,
  },
  body: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  categoryBadge: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: typography.body,
    marginTop: 4,
    marginBottom: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justify: 'space-around',
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 24,
  },
  statBox: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 4,
  },
  statLabel: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  statDivider: {
    width: 1,
    height: '70%',
    backgroundColor: colors.border,
  },
  sectionHeader: {
    fontSize: typography.title,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: typography.body,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: 32,
  },
  actionButton: {
    flexDirection: 'row',
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  actionButtonInitial: {
    backgroundColor: colors.primary,
  },
  actionButtonDone: {
    backgroundColor: colors.accent,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});