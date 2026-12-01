import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import AnimeListScreen from './src/screens/AnimeListScreen';
import { COLORS } from './src/constants/theme';

export default function App() {
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" />
      <AnimeListScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
});
