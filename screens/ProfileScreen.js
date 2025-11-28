import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { AppContext } from '../App';

export default function ProfileScreen({ navigation }) {
  const { anonymousId, refreshAnonymousId } = useContext(AppContext);
  const [resetMessage, setResetMessage] = useState('');

  const handleReset = async () => {
    await refreshAnonymousId();
    setResetMessage('New anonymous identity created');
    setTimeout(() => setResetMessage(''), 2500);
  };

  return (
    <View style={styles.container}>
      <View style={styles.avatarCircle}>
        <Text style={styles.avatar}>👻</Text>
      </View>
      <Text style={styles.title}>Ghost Mode</Text>
      <Text style={styles.subtitle}>anonymous id</Text>
      <Text style={styles.idText}>{anonymousId}</Text>
      <View style={styles.statRow}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Coins</Text>
          <Text style={styles.statValue}>0</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Badges</Text>
          <Text style={styles.statValue}>None</Text>
        </View>
      </View>
      {resetMessage ? <Text style={styles.resetMessage}>{resetMessage}</Text> : null}
      <TouchableOpacity style={styles.button} onPress={handleReset}>
        <Text style={styles.buttonText}>Reset anonymousId</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={() => navigation.navigate('Settings')}>
        <Text style={styles.secondaryText}>Settings</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b0b0f',
    padding: 20,
    alignItems: 'center',
  },
  avatarCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#111118',
    borderWidth: 2,
    borderColor: '#1f1f2a',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
  },
  avatar: {
    fontSize: 52,
  },
  title: {
    color: '#f8f8fc',
    fontSize: 22,
    fontWeight: '800',
    marginTop: 16,
  },
  subtitle: {
    color: '#6b6b7a',
    marginTop: 4,
  },
  idText: {
    color: '#c5c5d1',
    textAlign: 'center',
    marginTop: 12,
  },
  statRow: {
    flexDirection: 'row',
    marginTop: 24,
    width: '100%',
    justifyContent: 'space-between',
  },
  statBox: {
    flex: 1,
    backgroundColor: '#111118',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1f1f2a',
    marginHorizontal: 6,
  },
  statLabel: {
    color: '#6b6b7a',
  },
  statValue: {
    color: '#f1f1f5',
    fontWeight: '800',
    marginTop: 6,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#8b5cf6',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#0b0b0f',
    fontWeight: '800',
  },
  secondaryButton: {
    backgroundColor: '#1a1a25',
    borderWidth: 1,
    borderColor: '#1f1f2a',
  },
  secondaryText: {
    color: '#f1f1f5',
    fontWeight: '700',
  },
  resetMessage: {
    color: '#8b5cf6',
    marginTop: 10,
  },
});
