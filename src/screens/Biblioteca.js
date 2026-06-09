import React from 'react';
import { ScrollView, View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { musica } from '../data/musica';



const BibliotecaScreen = ({ navigation }) => {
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
      <View style={styles.baloes}>
        <View style={styles.balao}>
          <Text style={styles.balaoText}>Playlist</Text>
        </View>
        <View style={styles.balao}>
          <Text style={styles.balaoText}>Podcasts</Text>
        </View>
        <View style={styles.balao}>
          <Text style={styles.balaoText}>Álbum</Text>
        </View>
        <View style={styles.balao}>
          <Text style={styles.balaoText}>Artista</Text>
        </View>
      </View>
       <FlatList
              data={musica}
              renderItem={renderItem}
              keyExtractor={item => item.id}
              contentContainerStyle={styles.listContent}
            />
    </View>
    
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#121212',
  },
  baloes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  balao: {
    width: 80,
    height: 25,
    backgroundColor: '#292929',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  balaoText: {
    fontSize: 14,
    color: '#ffffff',
  },
 
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    color: '#555555',
    textAlign: 'center',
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

export default BibliotecaScreen;

