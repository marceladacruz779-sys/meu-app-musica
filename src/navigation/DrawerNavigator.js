import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import TabNavigator from './TabNavigator';
import { propriedades } from '../data/propriedades';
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
        headerStyle: { backgroundColor: '#FFE600', elevation: 0, shadowOpacity: 0 },
        headerTintColor: '#333333',
        drawerActiveBackgroundColor: '#3483FA',
        drawerActiveTintColor: '#FFFFFF'
      }}
      drawerContent={props => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen name="Mercado Livre" component={TabNavigator} />
    </Drawer.Navigator>
  );
};


const styles = StyleSheet.create({
    header: {
        backgroundColor: '#FFE600',
        paddingTop: 50,
        paddingBottom: 20,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333333',
        marginHorizontal: 20,
    },
    item: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#EEEEEE'
    },
    itemText: {
        fontSize: 16,
        color: '#333333'
    }
})

export default DrawerNavigator;
