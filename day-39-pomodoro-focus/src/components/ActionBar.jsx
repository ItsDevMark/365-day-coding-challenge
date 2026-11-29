import React from 'react';
import { View, Pressable, Text, StyleSheet } from 'react-native';

export default function ActionBar({ running, onToggle, onReset }) {
  return (
    <View style={styles.bar}>
      <Pressable onPress={onToggle} style={styles.primary}>
        <Text style={styles.text}>{running ? 'Pause' : 'Start'}</Text>
      </Pressable>
      <Pressable onPress={onReset} style={styles.secondary}>
        <Text style={styles.text}>Reset</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', gap: 12, marginTop: 28 },
  primary: { backgroundColor: '#f43f5e', paddingVertical: 12, paddingHorizontal: 28, borderRadius: 10 },
  secondary: { backgroundColor: '#374151', paddingVertical: 12, paddingHorizontal: 28, borderRadius: 10 },
  text: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
