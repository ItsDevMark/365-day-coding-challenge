import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TicketMeta({ date, seat, code }) {
  return (
    <View style={styles.grid}>
      <View><Text style={styles.lbl}>DATE</Text><Text style={styles.val}>{date}</Text></View>
      <View><Text style={styles.lbl}>SEAT</Text><Text style={styles.val}>{seat}</Text></View>
      <View><Text style={styles.lbl}>CODE</Text><Text style={styles.val}>{code}</Text></View>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  lbl: { color: '#64748b', fontSize: 11, letterSpacing: 1 },
  val: { color: '#e2e8f0', fontSize: 14, fontWeight: '600', marginTop: 2 },
});
