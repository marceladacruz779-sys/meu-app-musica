import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Home from '../screens/Home';
import MusicaDetali from '../screens/MusicaDetali';

const Stack = createStackNavigator();

const HomeStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#FF4545',
          elevation: 0, 
          shadowOpacity: 0,
        },
        headerTintColor: '#333333',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
      <Stack.Screen name="MusicaDetali" component={MusicaDetali} options={{ title: 'Musica' }} />
    </Stack.Navigator>
  );
};

export default HomeStackNavigator;
