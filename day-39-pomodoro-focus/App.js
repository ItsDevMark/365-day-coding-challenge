import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import TimerRing from './src/components/TimerRing';
import ActionBar from './src/components/ActionBar';
import { usePomodoro } from './src/hooks/usePomodoro';

export default function App() {
  const { secondsLeft, running, mode, toggle, reset } = usePomodoro(25, 5);
  return (
    <SafeAreaView style={styles.container}>
      <TimerRing secondsLeft={secondsLeft} mode={mode} />
      <ActionBar running={running} onToggle={toggle} onReset={reset} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: '#111827', justifyContent: 'center', alignItems: 'center' } });
