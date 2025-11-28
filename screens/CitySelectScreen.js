import React, { useContext, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { cities } from '../utils/cities';
import { AppContext } from '../App';

export default function CitySelectScreen({ navigation }) {
  const { setSelectedCity } = useContext(AppContext);
  const [city, setCity] = useState(cities[0]);

  useEffect(() => {
    const loadCity = async () => {
      const savedCity = await AsyncStorage.getItem('selectedCity');
      if (savedCity) {
        setCity(savedCity);
      }
    };

    loadCity();
  }, []);

  const handleContinue = async () => {
    await AsyncStorage.setItem('selectedCity', city);
    setSelectedCity(city);
    navigation.replace('Main');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Where are you vibing from?</Text>
      <Text style={styles.subtitle}>Pick your city to see the local feed.</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={city}
          onValueChange={(value) => setCity(value)}
          dropdownIconColor="#f1f1f5"
          style={styles.picker}
        >
          {cities.map((item) => (
            <Picker.Item key={item} label={item} value={item} color="#f1f1f5" />
          ))}
        </Picker>
      </View>
      <TouchableOpacity style={styles.button} onPress={handleContinue}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b0b0f',
    padding: 24,
  },
  title: {
    color: '#f8f8fc',
    fontSize: 24,
    fontWeight: '800',
    marginTop: 20,
    marginBottom: 8,
  },
  subtitle: {
    color: '#c5c5d1',
    fontSize: 16,
    marginBottom: 20,
  },
  pickerContainer: {
    backgroundColor: '#111118',
    borderRadius: 12,
    borderColor: '#1f1f2a',
    borderWidth: 1,
    overflow: 'hidden',
  },
  picker: {
    color: '#f1f1f5',
  },
  button: {
    marginTop: 24,
    backgroundColor: '#8b5cf6',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#0b0b0f',
    fontWeight: '700',
    fontSize: 16,
  },
});
