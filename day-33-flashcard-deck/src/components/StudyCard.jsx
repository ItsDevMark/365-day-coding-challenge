import React, { useState } from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';

export default function StudyCard({ front, back }) {
  const [revealed, setRevealed] = useState(false);
  return (
    <Pressable onPress={() => setRevealed((v) => !v)} style={[styles.card, revealed && styles.back]}>
      <Text style={styles.badge}>{revealed ? 'ANSWER' : 'PROMPT'}</Text>
      <Text style={styles.body}>{revealed ? back : front}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#1e293b', borderRadius: 16, padding: 28, minHeight: 200, justifyContent: 'center', alignItems: 'center' },
  back: { backgroundColor: '#065f46' },
  badge: { color: '#cbd5e1', fontSize: 11, letterSpacing: 1.5, marginBottom: 12 },
  body: { color: '#fff', fontSize: 18, textAlign: 'center', fontWeight: '500' },
});
