import { Pressable, StyleSheet, Text, View } from 'react-native';

const OPTIONS = ['breakfast', 'lunch', 'dinner', 'snacks'];

export default function HomeScreen({ onSelectMealType, onOpenCalendar, onOpenFamily }) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>What should we cook today?</Text>
      <View style={styles.grid}>
        {OPTIONS.map((item) => (
          <Pressable key={item} style={styles.optionButton} onPress={() => onSelectMealType(item)}>
            <Text style={styles.optionText}>{item[0].toUpperCase() + item.slice(1)}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable style={styles.secondary} onPress={onOpenCalendar}>
        <Text style={styles.secondaryText}>View history calendar</Text>
      </Pressable>

      <Pressable style={styles.secondary} onPress={onOpenFamily}>
        <Text style={styles.secondaryText}>Family setup</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, flex: 1, backgroundColor: '#F9FAFB' },
  header: { fontSize: 28, fontWeight: '700', marginTop: 80, marginBottom: 24, color: '#111827' },
  grid: { gap: 12 },
  optionButton: {
    backgroundColor: '#111827',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center'
  },
  optionText: { color: '#FFFFFF', fontSize: 18, fontWeight: '600' },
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
