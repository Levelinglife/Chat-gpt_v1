import { Pressable, StyleSheet, Text, View } from 'react-native';
import MealCard from '../components/MealCard';

export default function SuggestionScreen({ mealType, suggestions, onRefresh, onSaveMeals, onVote, votes, onBack }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{mealType[0].toUpperCase() + mealType.slice(1)} ideas</Text>
      {suggestions.map((meal) => (
        <Pressable key={meal.id} onPress={() => onVote(meal.id)}>
          <MealCard meal={meal} votes={votes[meal.id] || 0} />
        </Pressable>
      ))}
      <Text style={styles.caption}>Tap a meal to vote for family decision.</Text>

      <View style={styles.row}>
        <Pressable style={styles.button} onPress={onRefresh}>
          <Text style={styles.buttonText}>Refresh</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={onSaveMeals}>
          <Text style={styles.buttonText}>Save</Text>
        </Pressable>
      </View>

      <Pressable style={styles.secondary} onPress={onBack}>
        <Text style={styles.secondaryText}>Back</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, flex: 1, backgroundColor: '#F9FAFB' },
  title: { fontSize: 28, fontWeight: '700', marginTop: 40, marginBottom: 16, color: '#111827' },
  caption: { color: '#6B7280', marginBottom: 16 },
  row: { flexDirection: 'row', gap: 12 },
  button: {
    flex: 1,
    backgroundColor: '#111827',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center'
  },
  buttonText: { color: '#FFFFFF', fontWeight: '600' },
  secondary: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center'
  },
  secondaryText: { color: '#374151' }
});
