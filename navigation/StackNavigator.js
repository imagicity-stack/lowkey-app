import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import SplashScreen from '../screens/SplashScreen';
import Onboarding1 from '../screens/Onboarding1';
import Onboarding2 from '../screens/Onboarding2';
import Onboarding3 from '../screens/Onboarding3';
import CitySelectScreen from '../screens/CitySelectScreen';
import PostDetailScreen from '../screens/PostDetailScreen';
import CategoryScreen from '../screens/CategoryScreen';
import SettingsScreen from '../screens/SettingsScreen';
import TabNavigator from './TabNavigator';

const Stack = createStackNavigator();

const screenOptions = {
  headerStyle: { backgroundColor: '#0f0f15' },
  headerTintColor: '#f1f1f5',
  headerTitleStyle: { fontWeight: '600' },
  cardStyle: { backgroundColor: '#0b0b0f' },
};

export default function StackNavigator() {
  return (
    <Stack.Navigator initialRouteName="Splash" screenOptions={screenOptions}>
      <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Onboarding1" component={Onboarding1} options={{ headerShown: false }} />
      <Stack.Screen name="Onboarding2" component={Onboarding2} options={{ headerShown: false }} />
      <Stack.Screen name="Onboarding3" component={Onboarding3} options={{ headerShown: false }} />
      <Stack.Screen name="CitySelect" component={CitySelectScreen} options={{ title: 'Choose City' }} />
      <Stack.Screen name="Main" component={TabNavigator} options={{ headerShown: false }} />
      <Stack.Screen name="PostDetail" component={PostDetailScreen} options={{ title: 'Post Detail' }} />
      <Stack.Screen name="Category" component={CategoryScreen} options={({ route }) => ({ title: route.params?.category || 'Category' })} />
      <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
    </Stack.Navigator>
  );
}
