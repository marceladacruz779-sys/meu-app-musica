import React from 'react';
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { musica } from '../data/musica';

const HomeScreen = ({ navigation }) => {
  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.musicaContainer} onPress={() => navigation.navigate('MusicaDetali', { product: item })}>
      <Image source={{ uri: item.image }} style={styles.musica} />
      <View style={styles.texto}>
        <Text style={styles.musicaName}>{item.name}</Text>
        <Text style={styles.musicaCantor}>{item.cantor}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={musica}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={3}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 8,
    backgroundColor: '#121212',
  },
  musicaContainer: {
    flex: 1,
    margin: 4,
    padding: 15,
    backgroundColor: '#121212',
    borderRadius: 8,
    elevation: 2,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  musica: {
    display: 'flex',
    width: 120,
    height: 120,
    resizeMode: 'contain',
    marginBottom: 10,
  },
  texto: {
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 12,
    marginBottom: 8,
    color: '#444343',
  },
  musicaName: {
    fontSize: 16,
    color: '#838383',
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  musicaCantor: {
    fontSize: 14,
    color: '#484848',
  },
});

export default HomeScreen;
