import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StrengthMeter({ label, color }) {
  return (
    <View style={styles.row}>
      <Text style={styles.prefix}>Strength:</Text>
      <Text style={[styles.badge, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 6, marginVertical: 10 },
  prefix: { color: '#9ca3af', fontSize: 14 },
  badge: { fontSize: 14, fontWeight: '700' },
});
