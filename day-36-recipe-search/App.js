import React, { useState } from 'react';
import { SafeAreaView, FlatList, StyleSheet } from 'react-native';
import { RECIPES } from './src/data/recipes';
import SearchInput from './src/components/SearchInput';
import RecipeCard from './src/components/RecipeCard';

export default function App() {
  const [query, setQuery] = useState('');
  const filtered = RECIPES.filter((r) => r.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <SafeAreaView style={styles.root}>
      <SearchInput value={query} onChangeText={setQuery} />
      <FlatList data={filtered} keyExtractor={(i) => i.id} renderItem={({ item }) => <RecipeCard {...item} />} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: '#111827', padding: 16 } });
