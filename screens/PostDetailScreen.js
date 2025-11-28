import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const replies = [
  'Sending you strength. One day at a time.',
  'Thanks for sharing this. You are not alone.',
  'Take a deep breath and give yourself grace.',
  'Hope tomorrow feels lighter for you.',
  'Rooting for you from afar!'
];

export default function PostDetailScreen({ navigation, route }) {
  const { post } = route.params || {};

  const fallbackPost = useMemo(
    () => ({
      title: 'Post not found',
      content: 'This story disappeared into the shadows.',
      category: 'Unknown',
      city: 'Somewhere',
    }),
    []
  );

  const currentPost = post || fallbackPost;

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        <Text style={styles.title}>{currentPost.title}</Text>
        <Text style={styles.meta}>{currentPost.city} • {currentPost.category}</Text>
        <Text style={styles.content}>{currentPost.content}</Text>
        <Text style={styles.sectionTitle}>Replies</Text>
        {replies.map((reply, index) => (
          <View key={index} style={styles.replyCard}>
            <Text style={styles.replyText}>{reply}</Text>
          </View>
        ))}
      </ScrollView>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b0b0f',
    padding: 16,
  },
  title: {
    color: '#f8f8fc',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 6,
  },
  meta: {
    color: '#8b5cf6',
    fontWeight: '700',
    marginBottom: 14,
  },
  content: {
    color: '#c5c5d1',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 20,
  },
  sectionTitle: {
    color: '#f1f1f5',
    fontWeight: '800',
    fontSize: 18,
    marginBottom: 10,
  },
  replyCard: {
    backgroundColor: '#111118',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#1f1f2a',
    marginBottom: 10,
  },
  replyText: {
    color: '#d6d6e3',
    lineHeight: 20,
  },
  backButton: {
    backgroundColor: '#1a1a25',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1f1f2a',
  },
  backText: {
    color: '#f1f1f5',
    fontWeight: '700',
  },
});
