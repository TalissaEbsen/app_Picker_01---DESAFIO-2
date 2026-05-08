import React, { useState } from 'react';
import { View, Text, TextInput, Picker, TouchableHighlight } from 'react-native';
import { estilos } from '../styleSheet/estilos';

function Conteudo() {
  const [nome, setNome] = useState('');
  const [linguagem, setLinguagem] = useState('Java');
  const [mensagem, setMensagem] = useState('');
  const [corDoInput, setCorDoInput] = useState('white');

  function corDeFoco(tipo) {
    if (tipo === 'foco') {
      setCorDoInput('orange');
    } else {
      setCorDoInput('white');
    }
  }

  function mostrarMensagem() {
    if (nome === '') {
      setMensagem('Por favor, Digite seu nome!');
    } else {
      setMensagem(`Olá ${nome}, a sua linguagem de programação favorita é ${linguagem}`);
    }
  }

  return (
    <View style={estilos.conteudo}>
      <Text style={estilos.tituloConteudo}>Digite seu nome</Text>
      <TextInput placeholder="Digite seu nome" style={[estilos.inputNome, { backgroundColor: corDoInput }]} value={nome} onChangeText={setNome} onFocus={() => corDeFoco('foco')} onBlur={() => corDeFoco('blur')} />

      <Text style={estilos.textoPicker}>Escolha uma linguagem:</Text>
      <Picker selectedValue={linguagem} style={estilos.picker} onValueChange={(itemValue) => setLinguagem(itemValue)}>
        <Picker.Item label="Java" value="Java" />
        <Picker.Item label="JavaScript" value="JavaScript" />
        <Picker.Item label="Python" value="Python" />
        <Picker.Item label="C#" value="C#" />
      </Picker>

      <TouchableHighlight style={estilos.botao} onPress={mostrarMensagem}>
        <Text style={estilos.textoBotao}>Confirmar</Text>
      </TouchableHighlight>

      {mensagem !== '' && (
        <View style={estilos.resultado}>
          <Text style={estilos.textoResultado}>{mensagem}</Text>
        </View>
      )}
    </View>
  );
}

export default Conteudo;
