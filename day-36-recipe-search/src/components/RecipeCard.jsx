import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function RecipeCard({ name, time, difficulty }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{name}</Text>
      <Text style={styles.meta}>{time} • {difficulty}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#27272a', padding: 14, borderRadius: 12, marginBottom: 10 },
  title: { color: '#f4f4f5', fontSize: 16, fontWeight: '600' },
  meta: { color: '#a1a1aa', fontSize: 13, marginTop: 4 },
});
