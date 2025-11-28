import React, { useEffect, useMemo, useState } from 'react';
import { NavigationContainer, DarkTheme as NavigationDarkTheme } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import StackNavigator from './navigation/StackNavigator';
import { getAnonymousId, resetAnonymousId } from './utils/generateAnonymousId';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AppContext = React.createContext({
  anonymousId: null,
  selectedCity: null,
  setSelectedCity: () => {},
  refreshAnonymousId: async () => {},
});

const customDarkTheme = {
  ...NavigationDarkTheme,
  colors: {
    ...NavigationDarkTheme.colors,
    background: '#0b0b0f',
    card: '#111118',
    text: '#f1f1f5',
    primary: '#8b5cf6',
    border: '#1f1f2a',
    notification: '#8b5cf6',
  },
};

export default function App() {
  const [anonymousId, setAnonymousId] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const bootstrap = async () => {
      const id = await getAnonymousId();
      const savedCity = await AsyncStorage.getItem('selectedCity');
      setAnonymousId(id);
      if (savedCity) {
        setSelectedCity(savedCity);
      }
      setIsReady(true);
    };

    bootstrap();
  }, []);

  const refreshAnonymousId = async () => {
    const newId = await resetAnonymousId();
    setAnonymousId(newId);
  };

  const contextValue = useMemo(
    () => ({ anonymousId, selectedCity, setSelectedCity, refreshAnonymousId }),
    [anonymousId, selectedCity]
  );

  if (!isReady) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator color="#8b5cf6" size="large" />
        <StatusBar style="light" />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppContext.Provider value={contextValue}>
        <NavigationContainer theme={customDarkTheme}>
          <StatusBar style="light" />
          <StackNavigator />
        </NavigationContainer>
      </AppContext.Provider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    backgroundColor: '#0b0b0f',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
