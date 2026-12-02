import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { adicionarTarefa } from '../db';

export default function NovaTarefaScreen({ navigation }) {
  const [descricao, setDescricao] = useState('');
  const [aviso, setAviso] = useState('');
  const [salvando, setSalvando] = useState(false);

  async function salvar() {
    if (descricao.trim() === '') {
      setAviso('Digite a descrição da tarefa antes de salvar.');
      return;
    }
    try {
      setSalvando(true);
      setAviso('');
      await adicionarTarefa(descricao.trim());
      navigation.goBack(); // volta para a lista, que recarrega sozinha
    } catch (e) {
      console.log('Erro ao salvar tarefa:', e.message);
      setAviso('Não foi possível salvar a tarefa. Tente novamente.');
      setSalvando(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>NOVA TAREFA</Text>

      <Text style={styles.rotulo}>Descrição:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex.: Estudar React Native"
        value={descricao}
        onChangeText={setDescricao}
      />

      {aviso !== '' && <Text style={styles.aviso}>{aviso}</Text>}

      <TouchableOpacity
        style={[styles.botao, salvando && { opacity: 0.6 }]}
        onPress={salvar}
        disabled={salvando}
      >
        <Text style={styles.botaoTexto}>SALVAR</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botaoSecundario}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.botaoSecundarioTexto}>VOLTAR</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f7fa' },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a2b4c',
    marginBottom: 20,
  },
  rotulo: { fontSize: 14, color: '#374151', marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  aviso: { color: '#b91c1c', marginTop: 10 },
  botao: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  botaoTexto: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  botaoSecundario: {
    borderWidth: 1,
    borderColor: '#2563eb',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  botaoSecundarioTexto: { color: '#2563eb', fontWeight: 'bold', fontSize: 16 },
});