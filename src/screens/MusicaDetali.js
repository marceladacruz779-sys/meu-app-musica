import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const MusicaDetaliScreen = ({ route }) => {
  const { product } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{product?.name || 'Detalhes da m�sica'}</Text>
      <Text style={styles.subtitle}>{product?.cantor || 'Cantor desconhecido'}</Text>
      {product?.image ? <Image source={{ uri: product.image }} style={styles.image} /> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#121212',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#838383',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#838383',
    marginBottom: 18,
  },
  image: {
    width: '100%',
    height: 350,
    borderRadius: 12,
    marginBottom: 18,
  },
  description: {
    fontSize: 16,
    color: '#555555',
  },
});

export default MusicaDetaliScreen;

