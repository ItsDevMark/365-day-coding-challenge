import React from 'react';
import { TextInput, StyleSheet } from 'react-native';

export default function SearchInput({ value, onChangeText }) {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder="Filter recipes..."
      placeholderTextColor="#9ca3af"
      style={styles.input}
    />
  );
}

const styles = StyleSheet.create({
  input: { backgroundColor: '#1f2937', color: '#fff', padding: 12, borderRadius: 10, marginBottom: 14, fontSize: 15 },
});
