import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function ImagemComTitulo({ titulo, corTitulo, imagem }) {
  return (
    <View style={styles.container}>
      <Text style={[styles.titulo, { color: corTitulo }]}>{titulo}</Text>
      <Image source={{ uri: imagem }} style={styles.imagem} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 30,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  imagem: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
  },
});
