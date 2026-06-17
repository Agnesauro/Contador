import React from 'react';
import { View, Text, StyleSheet } from 'react-native';


export default function CardContador({ quantidadeCliques }) {
  return (
    <View style={styles.card}>
      <Text style={styles.texto}>
        Você clicou {quantidadeCliques} vezes
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#2c2c2c', // cinza escuro
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 24,
    width: '85%',
    alignItems: 'center',
    marginBottom: 24,
  },
  texto: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});
