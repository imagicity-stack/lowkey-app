import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import PostCard from '../components/PostCard';
import { dummyPosts } from '../utils/dummyPosts';

export default function CategoryScreen({ navigation, route }) {
  const { category } = route.params || {};
  const posts = dummyPosts.filter((post) => post.category === category);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
        {posts.map((post) => (
          <PostCard key={post.id} post={post} onPress={() => navigation.navigate('PostDetail', { post })} />
        ))}
        {posts.length === 0 && (
          <Text style={styles.empty}>No posts yet in this vibe. Be the first to share!</Text>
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
  empty: {
    color: '#6b6b7a',
    textAlign: 'center',
    marginTop: 40,
  },
});
