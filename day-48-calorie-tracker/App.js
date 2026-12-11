import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import CaloriesScreen from './src/screens/CaloriesScreen';
import { COLORS } from './src/constants/theme';

export default function App() {
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" />
      <CaloriesScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
});
