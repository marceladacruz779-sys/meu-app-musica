import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import TabNavigator from './TabNavigator';
import { propriedades } from '../data/propriedades';
import Plano from '../screens/Plano'
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props) => {
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.header}>
        <Text style={styles.title}>Sunglow</Text>
      </View>
      <FlatList
        data={propriedades}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
            <TouchableOpacity style={styles.item}>
                <Text style={styles.itemText}>{item.name}</Text>
            </TouchableOpacity>
        )}
      />
    </View>
  );
}

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator 
      screenOptions={{
        headerStyle: { backgroundColor: '#121212', elevation: 0, shadowOpacity: 0 },
        headerTintColor: '#ffffff',
        drawerActiveBackgroundColor: '#838383',
        drawerActiveTintColor: '#838383',
        drawerStyle:{backgroundColor: '#121212'}
      }}
      drawerContent={props => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen name="Sunglow" component={TabNavigator} />
      
    </Drawer.Navigator>
  );
};


const styles = StyleSheet.create({
    header: {
        backgroundColor: '#121212',
        paddingTop: 50,
        paddingBottom: 20,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#ffffff',
        marginHorizontal: 20,
    },
    item: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#838383'
    },
    itemText: {
        fontSize: 16,
        color: '#838383'
    }
})

export default DrawerNavigator;
