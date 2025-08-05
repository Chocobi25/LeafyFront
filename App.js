// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import RegionSelectScreen from './src/screens/RegionSelectScreen';
import DateSelectScreen from './src/screens/DateSelectScreen';
import PlaceSelectScreen from './src/screens/PlaceSelectScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="RegionSelect" component={RegionSelectScreen} />
        <Stack.Screen name="DateSelect" component={DateSelectScreen} />
        <Stack.Screen name="PlaceSelect" component={PlaceSelectScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
