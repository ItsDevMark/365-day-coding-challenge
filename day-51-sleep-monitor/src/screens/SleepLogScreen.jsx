import React from 'react';
import { View, TextInput, FlatList, Text, StyleSheet } from 'react-native';
import NightCard from '../components/NightCard';
import { useSleepLog } from '../hooks/useSleepLog';
import { COLORS, SPACING } from '../constants/theme';

export default function SleepLogScreen() {
  const { items, query, setQuery, toggleItem, removeItem } = useSleepLog();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>SleepLog</Text>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search sleep-monitor..."
        placeholderTextColor={COLORS.muted}
        style={styles.input}
      />
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NightCard item={item} onToggle={toggleItem} onDelete={removeItem} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No items found.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, padding: SPACING.md },
  heading: { color: COLORS.text, fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  input: {
    backgroundColor: COLORS.card,
    color: COLORS.text,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    marginBottom: 14,
  },
  empty: { color: COLORS.muted, textAlign: 'center', marginTop: 24 },
});
