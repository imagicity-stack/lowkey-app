import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';

const topics = ['Love', 'Crush', 'Family', 'Stress', 'Fun', 'Wellness'];

export default function CreateScreen() {
  const [content, setContent] = useState('');
  const [topic, setTopic] = useState(topics[0]);

  const handleSubmit = () => {
    if (!content.trim()) {
      Alert.alert('Write something', 'Share a thought before submitting.');
      return;
    }
    setContent('');
    setTopic(topics[0]);
    Alert.alert('Posted', 'Your anonymous thought has been saved locally.');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Write a post</Text>
      <TextInput
        value={content}
        onChangeText={setContent}
        placeholder="Share what is on your mind..."
        placeholderTextColor="#5d5d6b"
        multiline
        style={styles.input}
      />
      <Text style={styles.label}>Choose a topic</Text>
      <View style={styles.pickerContainer}>
        <Picker selectedValue={topic} onValueChange={setTopic} dropdownIconColor="#f1f1f5" style={styles.picker}>
          {topics.map((item) => (
            <Picker.Item key={item} label={item} value={item} color="#f1f1f5" />
          ))}
        </Picker>
      </View>
      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Submit</Text>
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
  label: {
    color: '#f1f1f5',
    fontWeight: '700',
    marginTop: 12,
    marginBottom: 8,
  },
  input: {
    minHeight: 140,
    backgroundColor: '#111118',
    color: '#f8f8fc',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#1f1f2a',
    textAlignVertical: 'top',
  },
  pickerContainer: {
    backgroundColor: '#111118',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1f1f2a',
    marginBottom: 20,
  },
  picker: {
    color: '#f1f1f5',
  },
  button: {
    backgroundColor: '#8b5cf6',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#0b0b0f',
    fontWeight: '800',
    fontSize: 16,
  },
});
