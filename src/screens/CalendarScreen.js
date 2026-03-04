import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function CalendarScreen({ history, onBack }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recent meal history</Text>
      {history.length === 0 ? (
        <Text style={styles.empty}>No meals saved yet.</Text>
      ) : (
        history.map((entry) => (
          <View key={`${entry.mealId}-${entry.date}`} style={styles.row}>
            <Text style={styles.day}>{new Date(entry.date).toDateString()}</Text>
            <Text style={styles.meal}>{entry.mealName}</Text>
          </View>
        ))
      )}
      <Pressable style={styles.secondary} onPress={onBack}>
        <Text style={styles.secondaryText}>Back</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, flex: 1, backgroundColor: '#F9FAFB' },
  title: { fontSize: 28, fontWeight: '700', marginTop: 40, marginBottom: 16, color: '#111827' },
  empty: { color: '#6B7280' },
  row: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8
  },
  day: { fontSize: 12, color: '#6B7280' },
  meal: { marginTop: 4, fontSize: 16, fontWeight: '600', color: '#111827' },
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
