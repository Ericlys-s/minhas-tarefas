import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { listarTarefas, alternarTarefa, excluirTarefa } from '../db';

export default function TarefasScreen({ navigation }) {
  const [tarefas, setTarefas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const carregar = useCallback(async () => {
    try {
      setErro('');
      const lista = await listarTarefas();
      setTarefas(lista);
    } catch (e) {
      console.log('Erro ao carregar tarefas:', e.message);
      setErro('Não foi possível carregar as tarefas.');
    } finally {
      setCarregando(false);
    }
  }, []);

  // Recarrega a lista toda vez que a tela volta ao foco
  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  async function marcar(item) {
    try {
      await alternarTarefa(item.id, item.concluida);
      await carregar();
    } catch (e) {
      console.log('Erro ao atualizar tarefa:', e.message);
      setErro('Não foi possível atualizar a tarefa.');
    }
  }

  async function excluir(item) {
    try {
      await excluirTarefa(item.id);
      await carregar();
    } catch (e) {
      console.log('Erro ao excluir tarefa:', e.message);
      setErro('Não foi possível excluir a tarefa.');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>MINHAS TAREFAS</Text>

      {erro !== '' && (
        <View style={styles.caixaErro}>
          <Text style={styles.textoErro}>{erro}</Text>
          <TouchableOpacity onPress={carregar}>
            <Text style={styles.tentar}>Tentar novamente</Text>
          </TouchableOpacity>
        </View>
      )}

      {carregando ? (
        <ActivityIndicator size="large" style={{ marginTop: 24 }} />
      ) : (
        <FlatList
          data={tarefas}
          keyExtractor={(item) => String(item.id)}
          style={styles.lista}
          ListEmptyComponent={
            <Text style={styles.vazio}>
              Nenhuma tarefa ainda. Toque em "+ NOVA TAREFA".
            </Text>
          }
          renderItem={({ item }) => (
            <View style={styles.item}>
              <TouchableOpacity
                style={styles.itemTexto}
                onPress={() => marcar(item)}
              >
                <Text style={styles.caixinha}>
                  {item.concluida ? '☑' : '☐'}
                </Text>
                <Text
                  style={[
                    styles.descricao,
                    item.concluida ? styles.concluida : null,
                  ]}
                >
                  {item.descricao}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => excluir(item)}>
                <Text style={styles.excluir}>Excluir</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('NovaTarefa')}
      >
        <Text style={styles.botaoTexto}>+ NOVA TAREFA</Text>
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
    marginBottom: 12,
  },
  lista: { flex: 1 },
  vazio: { color: '#6b7280', marginTop: 24, textAlign: 'center' },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  itemTexto: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  caixinha: { fontSize: 22, marginRight: 10, color: '#2563eb' },
  descricao: { fontSize: 16, color: '#111827', flex: 1 },
  concluida: { textDecorationLine: 'line-through', color: '#9ca3af' },
  excluir: { color: '#b91c1c', fontWeight: 'bold', marginLeft: 10 },
  botao: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  botaoTexto: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  caixaErro: {
    backgroundColor: '#fef2f2',
    borderColor: '#fecaca',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  textoErro: { color: '#b91c1c' },
  tentar: { color: '#2563eb', fontWeight: 'bold', marginTop: 6 },
});