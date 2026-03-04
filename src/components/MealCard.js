import { StyleSheet, Text, View } from 'react-native';

export default function MealCard({ meal, votes }) {
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.title}>{meal.name}</Text>
        <Text style={styles.meta}>{meal.cookTime} min • {meal.difficulty} • {meal.dietType}</Text>
      </View>
      {typeof votes === 'number' && <Text style={styles.votes}>{votes} 👍</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF'
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827'
  },
  meta: {
    marginTop: 4,
    color: '#6B7280'
  },
  votes: {
    color: '#2563EB',
    fontWeight: '600'
  }
});
