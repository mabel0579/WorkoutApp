import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import WorkoutCard from '../components/WorkoutCard';
import { WORKOUT_DATA } from '../data/workouts';
import { colors, typography } from '../styles/theme';

export default function WorkoutListScreen({ navigation }) {
  const handleSelectWorkout = (workoutItem) => {
    navigation.navigate('WorkoutDetails', { workout: workoutItem });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.heading}>Explore Routines</Text>
        <Text style={styles.subheading}>Select a workout below to start your session</Text>

        <FlatList
          data={WORKOUT_DATA}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <WorkoutCard
              title={item.title}
              duration={item.duration}
              calories={item.calories}
              intensity={item.intensity}
              image={item.image}
              onPress={() => handleSelectWorkout(item)}
            />
          )}
          contentContainerStyle={styles.listPadding}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  heading: {
    fontSize: typography.header,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  subheading: {
    fontSize: typography.body,
    color: colors.textSecondary,
    marginBottom: 16,
    marginTop: 2,
  },
  listPadding: {
    paddingBottom: 24,
  },
});