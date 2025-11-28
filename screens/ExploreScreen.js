import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import CategoryCard from '../components/CategoryCard';
import { dummyPosts } from '../utils/dummyPosts';

const categories = ['Love', 'Crush', 'Family', 'Stress', 'Fun', 'Joy', 'Wellness'];

export default function ExploreScreen({ navigation }) {
  const categoryCounts = useMemo(() => {
    const counts = {};
    categories.forEach((cat) => {
      counts[cat] = dummyPosts.filter((post) => post.category === cat).length;
    });
    return counts;
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Explore categories</Text>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
        {categories.map((category) => (
          <CategoryCard
            key={category}
            label={`${category} • ${categoryCounts[category] || 0} posts`}
            onPress={() => navigation.navigate('Category', { category })}
          />
        ))}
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
  heading: {
    color: '#f8f8fc',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 14,
  },
});
