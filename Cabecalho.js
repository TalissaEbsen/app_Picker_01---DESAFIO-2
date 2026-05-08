import React from 'react';
import { View, Text } from 'react-native';
import { estilos } from '../styleSheet/estilos';

function Cabecalho() {
  return (
    <View>
      <View style={estilos.barraTopo} />
      <View style={estilos.cabecalhoContainer}>
        <Text style={estilos.icone}>📱</Text>
        <Text style={estilos.textoCabecalho}>Componente Picker</Text>
      </View>
    </View>
  );
}

export default Cabecalho;
