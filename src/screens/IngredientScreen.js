import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function IngredientScreen({ ingredientInput, setIngredientInput, onApply, onBack }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ingredient mode</Text>
      <Text style={styles.caption}>Enter what is available now and get better matches.</Text>
      <TextInput
        value={ingredientInput}
        onChangeText={setIngredientInput}
        placeholder="egg, onion, tomato"
        style={styles.input}
      />

      <Pressable style={styles.primary} onPress={onApply}>
        <Text style={styles.primaryText}>Apply ingredients</Text>
      </Pressable>

      <Pressable style={styles.secondary} onPress={onBack}>
        <Text style={styles.secondaryText}>Back</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, flex: 1, backgroundColor: '#F9FAFB' },
  title: { fontSize: 28, fontWeight: '700', marginTop: 40, marginBottom: 10, color: '#111827' },
  caption: { color: '#6B7280', marginBottom: 16 },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10
  },
  primary: {
    backgroundColor: '#111827',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12
  },
  primaryText: { color: '#FFFFFF', fontWeight: '600' },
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
