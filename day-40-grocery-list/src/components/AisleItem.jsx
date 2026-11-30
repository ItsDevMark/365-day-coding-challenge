import React from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING } from '../constants/theme';
import { formatAisleItemLabel } from '../utils/formatGroceries';

export default function AisleItem({ item, onToggle, onDelete }) {
  return (
    <Pressable
      onPress={() => onToggle(item.id)}
      onLongPress={() => onDelete(item.id)}
      style={[styles.card, item.active && styles.activeCard]}
    >
      <View>
        <Text style={styles.title}>{item.item}</Text>
        <Text style={styles.sub}>{formatAisleItemLabel(item.item, item.qty)}</Text>
      </View>
      <Text style={item.active ? styles.on : styles.off}>
        {item.active ? 'ON' : 'OFF'}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: 12,
    marginBottom: SPACING.sm,
  },
  activeCard: { borderLeftWidth: 4, borderLeftColor: COLORS.accent },
  title: { color: COLORS.text, fontSize: 16, fontWeight: '600' },
  sub: { color: COLORS.muted, fontSize: 12, marginTop: 2 },
  on: { color: COLORS.success, fontWeight: '700' },
  off: { color: COLORS.danger, fontWeight: '700' },
});
