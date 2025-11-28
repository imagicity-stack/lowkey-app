import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function Onboarding1({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Share feelings anonymously</Text>
      <Text style={styles.subtitle}>Drop your thoughts in a safe space without revealing who you are.</Text>
      <View style={styles.buttonRow}>
        <TouchableOpacity style={[styles.button, styles.secondary]} onPress={() => navigation.replace('CitySelect')}>
          <Text style={styles.secondaryText}>Skip</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Onboarding2')}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b0b0f',
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    color: '#f8f8fc',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 12,
  },
  subtitle: {
    color: '#c5c5d1',
    fontSize: 16,
    lineHeight: 24,
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 32,
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    backgroundColor: '#8b5cf6',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginLeft: 10,
  },
  secondary: {
    backgroundColor: '#1a1a25',
    marginLeft: 0,
    marginRight: 10,
  },
  buttonText: {
    color: '#0b0b0f',
    fontWeight: '700',
    fontSize: 15,
  },
  secondaryText: {
    color: '#f1f1f5',
    fontWeight: '700',
    fontSize: 15,
  },
});
