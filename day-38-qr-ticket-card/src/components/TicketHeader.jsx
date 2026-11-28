import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TicketHeader({ event, venue }) {
  return (
    <View style={styles.head}>
      <Text style={styles.title}>{event}</Text>
      <Text style={styles.venue}>{venue}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  head: { borderBottomWidth: 1, borderBottomColor: '#334155', paddingBottom: 12, marginBottom: 12 },
  title: { color: '#f8fafc', fontSize: 20, fontWeight: '700' },
  venue: { color: '#94a3b8', fontSize: 13, marginTop: 4 },
});
