import React from 'react';
import { ScrollView, View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { musica } from '../data/musica1';

const ProfileScreen = ({ navigation }) => {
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
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.name}>Fulano de Tal</Text>
        <Text style={styles.subtitle}>10 seguidores</Text>
      </View>

      <View style={styles.numeros}>
        <Text style={styles.numeroItem}>10 seguidores</Text>
        <Text style={styles.numeroItem}>1.814 minutos</Text>
        <Text style={styles.numeroItem}>Top 3 músicas</Text>
        <Text style={styles.subtitle}>Suas músicas mais ouvidas</Text>
      </View>
      <FlatList
        data={musica}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
      />

      <Text style={styles.titulo}> Album mais ouvido </Text>
      <View style={styles.card}/>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#121212',
    flexGrow: 1,
  },

  banner: {
    fontSize: 18,
    color: '#ffffff',
    fontWeight: 'bold',
    alignSelf: 'center',
    marginBottom: 12,
  },

  header: {
    marginBottom: 12,
  },

  name: {
    fontSize: 22,
    color: '#ffffff',
  },

  subtitle: {
    fontSize: 14,
    color: '#838383',
  },

  titulo:{
    fontSize: 30,
    color: '#ffffff',
    marginBottom: 6,
    fontWeight: 'bold',
  },

  card:{
    borderRadius:20,
    width: 350,
    height: 350, 
    backgroundColor:'#FF4545'
  },

  numeros: {
    marginVertical: 12,
  },

  numeroItem: {
    fontSize: 30,
    color: '#ffffff',
    marginBottom: 6,
    fontWeight: 'bold',
  },

  sectionTitle: {
    fontSize: 16,
    color: '#ffffff',
    marginBottom: 8,
    fontWeight: 'bold',
  },

  listContent: {
    paddingBottom: 40,
  },

  musicaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginBottom: 8,
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
  },

  musica: {
    width: 94,
    height: 94,
    borderRadius: 6,
    marginRight: 12,
  },

  texto: {
    flex: 1,
  },

  musicaName: {
    fontSize: 18,
    color: '#838383',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  musicaCantor: {
    fontSize: 14,
    color: '#484848',
  },
});

export default ProfileScreen;
