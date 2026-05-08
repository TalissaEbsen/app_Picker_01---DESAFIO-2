import React from 'react';
import { View } from 'react-native';
import Cabecalho from './src/Componentes/Cabecalho';
import Conteudo from './src/Componentes/Conteudo';

export default function App() {
  return (
    <View style={{ flex: 1 }}>
      <Cabecalho />
      <Conteudo />
    </View>
  );
}
