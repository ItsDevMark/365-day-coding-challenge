import React from 'react';
import { SafeAreaView, FlatList, Text, StyleSheet } from 'react-native';
import HabitItem from './src/components/HabitItem';
import { useHabits } from './src/hooks/useHabits';

const SEED = [
  { id: '1', title: 'Code 30 mins in React Native', streak: 12, done: false },
  { id: '2', title: 'Review Data Mining notes', streak: 4, done: true },
];

export default function App() {
  const { habits, toggle } = useHabits(SEED);
  return (
    <SafeAreaView style={styles.root}>
      <Text style={styles.header}>Daily Habits</Text>
      <FlatList data={habits} keyExtractor={(i) => i.id} renderItem={({ item }) => <HabitItem habit={item} onToggle={toggle} />} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: '#09090b', padding: 16 }, header: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginBottom: 14 } });
