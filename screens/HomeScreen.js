import React, { useContext, useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { dummyPosts } from '../utils/dummyPosts';
import PostCard from '../components/PostCard';
import { AppContext } from '../App';

export default function HomeScreen({ navigation }) {
  const { selectedCity } = useContext(AppContext);
  const [feedType, setFeedType] = useState('local');

  const posts = useMemo(() => {
    if (feedType === 'india') return dummyPosts;
    if (!selectedCity) return dummyPosts.slice(0, 4);
    return dummyPosts.filter((post) => post.city === selectedCity);
  }, [feedType, selectedCity]);

  return (
    <View style={styles.container}>
      <View style={styles.toggleRow}>
        <TouchableOpacity
          style={[styles.toggleButton, feedType === 'local' && styles.toggleActive]}
          onPress={() => setFeedType('local')}
        >
          <Text style={[styles.toggleText, feedType === 'local' && styles.toggleTextActive]}>
            Local Feed
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleButton, feedType === 'india' && styles.toggleActive]}
          onPress={() => setFeedType('india')}
        >
          <Text style={[styles.toggleText, feedType === 'india' && styles.toggleTextActive]}>
            India Feed
          </Text>
        </TouchableOpacity>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {posts.map((post) => (
          <PostCard key={post.id} post={post} onPress={() => navigation.navigate('PostDetail', { post })} />
        ))}
        {posts.length === 0 && (
          <Text style={styles.emptyState}>No posts yet for this city. Switch to India feed!</Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b0b0f',
    padding: 16,
  },
  toggleRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1f1f2a',
    marginRight: 10,
    backgroundColor: '#111118',
  },
  toggleActive: {
    backgroundColor: '#8b5cf6',
    borderColor: '#8b5cf6',
  },
  toggleText: {
    color: '#c5c5d1',
    textAlign: 'center',
    fontWeight: '700',
  },
  toggleTextActive: {
    color: '#0b0b0f',
  },
  scrollContent: {
    paddingBottom: 30,
  },
  emptyState: {
    color: '#6b6b7a',
    textAlign: 'center',
    marginTop: 40,
  },
});
