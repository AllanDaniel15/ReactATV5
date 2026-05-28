import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';

export default function HomeScreen() {
  const [tarefa, setTarefa] =
    useState('');

  const [lista, setLista] =
    useState([
      {
        id: '1',
        nome: 'Estudar React Native',
        concluida: false,
      },
      {
        id: '2',
        nome: 'Treinar handebol',
        concluida: true,
      },
    ]);

  function adicionarTarefa() {
    if (tarefa.trim() === '') {
      return;
    }

    const novaTarefa = {
      id: Date.now().toString(),
      nome: tarefa,
      concluida: false,
    };

    setLista([...lista, novaTarefa]);
    setTarefa('');
  }

  function concluirTarefa(id: string) {
    const novaLista = lista.map(
      (item) =>
        item.id === id
          ? {
              ...item,
              concluida:
                !item.concluida,
            }
          : item
    );

    setLista(novaLista);
  }

  function removerTarefa(id: string) {
    const novaLista = lista.filter(
      (item) => item.id !== id
    );

    setLista(novaLista);
  }

  const tarefasConcluidas =
    lista.filter(
      (item) => item.concluida
    ).length;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        ✅ To-do List
      </Text>

      <Text style={styles.contador}>
        Concluídas:
        {' '}
        {tarefasConcluidas}
      </Text>

      <View style={styles.inputArea}>
        <TextInput
          style={styles.input}
          placeholder="Digite uma tarefa"
          value={tarefa}
          onChangeText={setTarefa}
        />

        <TouchableOpacity
          style={styles.botaoAdicionar}
          onPress={adicionarTarefa}
        >
          <Text
            style={styles.textoBotao}
          >
            Adicionar
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={lista}
        keyExtractor={(item) =>
          item.id
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity
              onPress={() =>
                concluirTarefa(
                  item.id
                )
              }
              style={
                styles.infoArea
              }
            >
              <Text
                style={[
                  styles.tarefa,
                  item.concluida &&
                    styles.concluida,
                ]}
              >
                {item.nome}
              </Text>

              <Text>
                {item.concluida
                  ? '✅ Concluída'
                  : '⏳ Pendente'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={
                styles.botaoRemover
              }
              onPress={() =>
                removerTarefa(
                  item.id
                )
              }
            >
              <Text
                style={
                  styles.textoRemover
                }
              >
                X
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        '#F5F5F5',
      padding: 20,
      paddingTop: 50,
    },

    titulo: {
      fontSize: 30,
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: 10,
    },

    contador: {
      fontSize: 18,
      textAlign: 'center',
      marginBottom: 20,
    },

    inputArea: {
      flexDirection: 'row',
      marginBottom: 20,
    },

    input: {
      flex: 1,
      backgroundColor:
        '#FFF',
      borderRadius: 10,
      paddingHorizontal: 15,
      fontSize: 16,
      marginRight: 10,
    },

    botaoAdicionar: {
      backgroundColor:
        '#1E90FF',
      padding: 15,
      borderRadius: 10,
      justifyContent:
        'center',
    },

    textoBotao: {
      color: '#FFF',
      fontWeight: 'bold',
    },

    card: {
      backgroundColor:
        '#FFF',
      padding: 15,
      borderRadius: 12,
      marginBottom: 12,
      flexDirection: 'row',
      justifyContent:
        'space-between',
      alignItems: 'center',
      elevation: 3,
    },

    infoArea: {
      flex: 1,
    },

    tarefa: {
      fontSize: 18,
      fontWeight: 'bold',
    },

    concluida: {
      textDecorationLine:
        'line-through',
      color: 'gray',
    },

    botaoRemover: {
      backgroundColor:
        'red',
      width: 35,
      height: 35,
      borderRadius: 20,
      justifyContent:
        'center',
      alignItems: 'center',
    },

    textoRemover: {
      color: '#FFF',
      fontWeight: 'bold',
      fontSize: 16,
    },
  });