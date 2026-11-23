import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { formatPHP } from '../utils/currency';

export default function TransactionRow({ item, onDelete }) {
  return (
    <TouchableOpacity onLongPress={() => onDelete(item.id)} style={styles.row}>
      <View>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.sub}>{item.category}</Text>
      </View>
      <Text style={[styles.amt, item.isIncome ? styles.in : styles.out]}>
        {item.isIncome ? '+' : '-'}{formatPHP(item.amount)}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', padding: 14, backgroundColor: '#1e1e2e', borderRadius: 10, marginVertical: 4 },
  title: { color: '#fff', fontSize: 15, fontWeight: '600' },
  sub: { color: '#9ca3af', fontSize: 12 },
  amt: { fontSize: 15, fontWeight: '700', alignSelf: 'center' },
  in: { color: '#10b981' },
  out: { color: '#f87171' },
});
