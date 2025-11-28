import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppContext } from '../App';

export default function SettingsScreen() {
  const { setSelectedCity, refreshAnonymousId } = useContext(AppContext);
  const [darkMode, setDarkMode] = useState(true);
  const [status, setStatus] = useState('');

  const handleClear = async () => {
    await AsyncStorage.clear();
    setSelectedCity(null);
    await refreshAnonymousId();
    setStatus('Storage cleared. Fresh anonymousId set.');
    Alert.alert('Cleared', 'Local data cleared.');
  };

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View>
          <Text style={styles.label}>Dark mode</Text>
          <Text style={styles.caption}>UI is already tuned for dark vibes.</Text>
        </View>
        <Switch
          value={darkMode}
          onValueChange={setDarkMode}
          thumbColor="#8b5cf6"
          trackColor={{ true: '#4c1d95', false: '#1f1f2a' }}
        />
      </View>
      <TouchableOpacity style={styles.button} onPress={handleClear}>
        <Text style={styles.buttonText}>Clear AsyncStorage</Text>
      </TouchableOpacity>
      {status ? <Text style={styles.status}>{status}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b0b0f',
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#111118',
    borderWidth: 1,
    borderColor: '#1f1f2a',
    marginBottom: 20,
  },
  label: {
    color: '#f1f1f5',
    fontWeight: '800',
    fontSize: 16,
  },
  caption: {
    color: '#6b6b7a',
    marginTop: 4,
  },
  button: {
    backgroundColor: '#8b5cf6',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#0b0b0f',
    fontWeight: '800',
  },
  status: {
    color: '#8b5cf6',
    marginTop: 12,
  },
});
