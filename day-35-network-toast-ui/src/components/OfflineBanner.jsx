import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function OfflineBanner({ isConnected }) {
  if (isConnected) return null;
  return (
    <View style={styles.banner}>
      <Text style={styles.txt}>Offline mode — changes will sync later</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: { backgroundColor: '#dc2626', paddingVertical: 8, alignItems: 'center' },
  txt: { color: '#fff', fontSize: 13, fontWeight: '600' },
});
