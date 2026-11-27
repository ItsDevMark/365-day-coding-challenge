import React from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';

export default function HabitItem({ habit, onToggle }) {
  return (
    <Pressable onPress={() => onToggle(habit.id)} style={styles.row}>
      <View>
        <Text style={[styles.name, habit.done && styles.done]}>{habit.title}</Text>
        <Text style={styles.meta}>{habit.streak}-day streak</Text>
      </View>
      <View style={[styles.box, habit.done && styles.checked]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 14, backgroundColor: '#18181b', borderRadius: 12, marginBottom: 10 },
  name: { color: '#fff', fontSize: 16, fontWeight: '600' },
  done: { textDecorationLine: 'line-through', color: '#71717a' },
  meta: { color: '#f59e0b', fontSize: 12, marginTop: 3 },
  box: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: '#52525b' },
  checked: { backgroundColor: '#22c55e', borderColor: '#22c55e' },
});
