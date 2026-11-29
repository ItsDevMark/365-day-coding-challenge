import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { formatSeconds } from '../utils/formatTime';

export default function TimerRing({ secondsLeft, mode }) {
  return (
    <View style={[styles.ring, mode === 'break' && styles.breakRing]}>
      <Text style={styles.mode}>{mode.toUpperCase()}</Text>
      <Text style={styles.time}>{formatSeconds(secondsLeft)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ring: { width: 220, height: 220, borderRadius: 110, borderWidth: 8, borderColor: '#f43f5e', justifyContent: 'center', alignItems: 'center' },
  breakRing: { borderColor: '#10b981' },
  mode: { color: '#9ca3af', fontSize: 13, letterSpacing: 2 },
  time: { color: '#fff', fontSize: 44, fontWeight: 'bold', marginTop: 6 },
});
