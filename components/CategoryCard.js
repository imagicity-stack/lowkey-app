import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function CategoryCard({ label, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: 16,
    paddingHorizontal: 18,
    backgroundColor: '#111118',
    borderRadius: 12,
    borderColor: '#1f1f2a',
    borderWidth: 1,
    marginBottom: 12,
  },
  text: {
    color: '#f1f1f5',
    fontSize: 16,
    fontWeight: '600',
  },
});
