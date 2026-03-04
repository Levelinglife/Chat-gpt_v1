import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function FamilySetupScreen({ familyMembers, draftMember, onDraftChange, onAddMember, onBack }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Family setup</Text>

      <TextInput
        value={draftMember.name}
        placeholder="Name"
        style={styles.input}
        onChangeText={(value) => onDraftChange('name', value)}
      />
      <TextInput
        value={draftMember.diet}
        placeholder="Diet (veg / non-veg / egg)"
        style={styles.input}
        onChangeText={(value) => onDraftChange('diet', value)}
      />
      <TextInput
        value={draftMember.dislikes}
        placeholder="Dislikes (comma separated)"
        style={styles.input}
        onChangeText={(value) => onDraftChange('dislikes', value)}
      />

      <Pressable style={styles.primary} onPress={onAddMember}>
        <Text style={styles.primaryText}>Add member</Text>
      </Pressable>

      {familyMembers.map((member) => (
        <Text key={member.id} style={styles.member}>• {member.name} ({member.diet})</Text>
      ))}

      <Pressable style={styles.secondary} onPress={onBack}>
        <Text style={styles.secondaryText}>Back</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, flex: 1, backgroundColor: '#F9FAFB' },
  title: { fontSize: 28, fontWeight: '700', marginTop: 40, marginBottom: 16, color: '#111827' },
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
  member: { color: '#374151', marginBottom: 4 },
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
