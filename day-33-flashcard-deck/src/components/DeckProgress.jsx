import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DeckProgress({ current, total }) {
  const pct = total ? Math.round(((current + 1) / total) * 100) : 0;
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>Card {current + 1} of {total} ({pct}%)</Text>
      <View style={styles.track}><View style={[styles.fill, { width: `${pct}%` }]} /></View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 16 },
  label: { color: '#94a3b8', fontSize: 13, marginBottom: 6 },
  track: { height: 6, backgroundColor: '#334155', borderRadius: 4, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: '#38bdf8' },
});
