import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeStackNavigator from './StackNavigator';
import BuscarScreen from '../screens/Buscar';
import PerfilScreen from '../screens/Perfil';
import BibliotecaScreen from '../screens/Biblioteca';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Início') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Pesquisa') {
            iconName = focused ? 'search' : 'search-outline';
          }else if (route.name === 'Perfil') {
            iconName = focused ? 'person' : 'person-outline';
          }else if (route.name === 'Biblioteca') {
            iconName = focused ? 'bar-chart' : 'bar-chart-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#838383',
        tabBarInactiveTintColor: '#999999',
        tabBarActiveBackgroundColor: '#121212',
        tabBarInactiveBackgroundColor: '#121212',
        headerShown: false,
      })}
    >
      <Tab.Screen name="Início" component={HomeStackNavigator} />
      <Tab.Screen name="Pesquisa" component={BuscarScreen} />
      <Tab.Screen name="Perfil" component={PerfilScreen} />
      <Tab.Screen name="Biblioteca" component={BibliotecaScreen} />

    </Tab.Navigator>
  );
};

export default TabNavigator;