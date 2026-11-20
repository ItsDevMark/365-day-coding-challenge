import React, { useState } from 'react';
import { SafeAreaView, Text, Button, StyleSheet } from 'react-native';
import { generatePassword } from './src/utils/generatePassword';
import { getPasswordStrength } from './src/utils/strength';
import StrengthMeter from './src/components/StrengthMeter';

export default function App() {
  const [pw, setPw] = useState(generatePassword(14));
  const strength = getPasswordStrength(pw);
  return (
    <SafeAreaView style={styles.root}>
      <Text style={styles.pw}>{pw}</Text>
      <StrengthMeter {...strength} />
      <Button title="Generate New" onPress={() => setPw(generatePassword(14))} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: '#111827', justifyContent: 'center', padding: 20 }, pw: { color: '#fff', fontSize: 22, fontFamily: 'monospace', marginBottom: 8 } });
