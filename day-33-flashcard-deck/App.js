import React, { useState } from 'react';
import { SafeAreaView, Button, StyleSheet } from 'react-native';
import { RN_DECK } from './src/data/decks';
import StudyCard from './src/components/StudyCard';
import DeckProgress from './src/components/DeckProgress';

export default function App() {
  const [index, setIndex] = useState(0);
  const card = RN_DECK[index];
  return (
    <SafeAreaView style={styles.root}>
      <DeckProgress current={index} total={RN_DECK.length} />
      <StudyCard key={card.id} front={card.front} back={card.back} />
      <Button title="Next Card" onPress={() => setIndex((i) => (i + 1) % RN_DECK.length)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: '#0f172a', padding: 20, justifyContent: 'center', gap: 18 } });
