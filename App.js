import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import ImagemComTitulo from './src/Components/ImagemComTitulo';
import CardContador from './src/Components/CardContador';

export default function App() {
  // Estado do contador
  const [contador, setContador] = useState(0);

  const incrementar = () => setContador((valorAtual) => valorAtual + 1);
  const decrementar = () => setContador((valorAtual) => valorAtual - 1);
  const resetar = () => setContador(0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <ImagemComTitulo
          titulo="Imagem importante abaixo!!"
          corTitulo="#FFFFFF"
          imagem="https://reactnative.dev/img/tiny_logo.png"
        />

        <CardContador quantidadeCliques={contador} />

        <TouchableOpacity style={styles.botao} onPress={incrementar}>
          <Text style={styles.textoBotao}>Incrementar (+1)</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} onPress={decrementar}>
          <Text style={styles.textoBotao}>Decrementar (-1)</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} onPress={resetar}>
          <Text style={styles.textoBotao}>Resetar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000000', // fundo preto
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  botao: {
    backgroundColor: '#3b82f6',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
    width: '85%',
    alignItems: 'center',
    marginBottom: 20, // margem inferior de 20px exigida pelo enunciado
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
