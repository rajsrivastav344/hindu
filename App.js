// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';

import HomeScreen from './src/screens/HomeScreen';
import RamayanScreen from './src/screens/RamayanScreen';
import MahabharatScreen from './src/screens/MahabharatScreen';
import DevScreen from './src/screens/DevScreen';
import ShlokScreen from './src/screens/ShlokScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            tabBarActiveTintColor: '#FF6F00',
            tabBarInactiveTintColor: '#FFECB3',
            tabBarStyle: {
              backgroundColor: '#1A0A00',
              borderTopWidth: 3,
              borderTopColor: '#FFD600',
              height: 65,
            },
            headerStyle: { backgroundColor: '#7B2D00' },
            headerTintColor: '#FFD600',
            headerTitleStyle: { fontWeight: 'bold', fontSize: 20 },
          }}
        >
          <Tab.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{ title: 'गृह पृष्ठ' }} 
          />
          <Tab.Screen name="रामायण" component={RamayanScreen} />
          <Tab.Screen name="महाभारत" component={MahabharatScreen} />
          <Tab.Screen name="देव-देवी" component={DevScreen} />
          <Tab.Screen name="श्लोक" component={ShlokScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}