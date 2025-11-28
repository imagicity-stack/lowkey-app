import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function PostCard({ post, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.city}>{post.city}</Text>
      </View>
      <Text style={styles.content} numberOfLines={3}>
        {post.content}
      </Text>
      <View style={styles.footer}>
        <Text style={styles.category}>{post.category}</Text>
        <Text style={styles.tagline}>LOWKEY • anonymous</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#111118',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#1f1f2a',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  title: {
    color: '#f8f8fc',
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
    marginRight: 10,
  },
  city: {
    color: '#8b5cf6',
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    color: '#c5c5d1',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: {
    color: '#a5a5b5',
    fontSize: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    backgroundColor: '#1a1a25',
    overflow: 'hidden',
  },
  tagline: {
    color: '#6b6b7a',
    fontSize: 12,
  },
});
