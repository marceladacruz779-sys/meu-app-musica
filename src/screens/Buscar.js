import React from 'react';
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { musica } from '../data/musica';


const BuscarScreen = ({ navigation}) => {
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
      <View style={styles.pesquisa}>
        <Ionicons name="search" size={20} color="#838383" />
        <Text style={styles.pesquisaText}>Pesquise aqui</Text>
      </View>
      <FlatList
        data={musica}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={1}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#292929',
  },
  text: {
    fontSize: 16,
    color: '#333333',
    textAlign: 'center',
  },
  musicaContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    margin: 4,
    padding: 15,
    backgroundColor: '#121212',
    borderRadius: 8,
    elevation: 2,
  },
  musica: {
    display: 'flex',
    width: 120,
    height: 120,
    resizeMode: 'contain',
    marginRight: 12,
  },
 
  texto: {
    flex: 1,
    alignItems: 'flex-start',
  },
  pesquisaText: {
    color: '#838383',
    marginLeft: 8,
  },
  
  pesquisa: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    margin: 8,
    borderRadius: 10,
    backgroundColor: '#1f1f1f',
  },
 
  musicaName: {
    fontSize: 18,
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

export default BuscarScreen;
