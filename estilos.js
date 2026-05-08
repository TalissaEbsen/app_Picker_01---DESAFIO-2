import { StyleSheet } from 'react-native';

const estilos = StyleSheet.create({
  barraTopo: { height: 15, backgroundColor: 'skyblue' },
  cabecalhoContainer: { backgroundColor: 'white', paddingVertical: 20, justifyContent: 'center', alignItems: 'center' },
  icone: { fontSize: 60, marginBottom: 10 },
  textoCabecalho: { fontSize: 22, fontWeight: 'bold', color: 'skyblue' },
  conteudo: { flex: 1, backgroundColor: 'skyblue', padding: 20, justifyContent: 'flex-start' },
  tituloConteudo: { fontSize: 18, fontWeight: 'bold', color: 'black', marginBottom: 15, textAlign: 'center' },
  inputNome: { borderWidth: 0, paddingHorizontal: 15, paddingVertical: 12, marginBottom: 15, borderRadius: 5, fontSize: 16, backgroundColor: 'white' },
  textoPicker: { fontSize: 16, fontWeight: '500', color: 'black', marginBottom: 10, textAlign: 'center' },
  picker: { height: 50, width: '100%', marginBottom: 15, backgroundColor: 'white', borderRadius: 5 },
  botao: { backgroundColor: 'limegreen', paddingVertical: 14, paddingHorizontal: 20, borderRadius: 5, alignItems: 'center', marginBottom: 15 },
  textoBotao: { fontSize: 16, fontWeight: 'bold', color: 'white' },
  resultado: { marginTop: 10, padding: 15, backgroundColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 5 },
  textoResultado: { fontSize: 15, color: 'black', fontWeight: '500', textAlign: 'center' },
});

export { estilos };
