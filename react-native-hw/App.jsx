/*
Динамічне отримання та відображення списку завдань:
Напишіть код прямо у Expo Snack (https://snack.expo.dev/) 
та після перевірки вставте результат у ваш поточний файл.

Вимоги:
- Використати React Native компоненти:
    - TextInput для введення числа — кількості завдань для запиту;
    - Button для виконання запиту;
    - FlatList для відображення списку завдань.
- Керувати станом за допомогою useState та useEffect:
    - tasks — масив отриманих завдань;
    - error — для обробки помилок.
    - loading — для індикації завантаження;
- При натисканні кнопки робити запит на API https://jsonplaceholder.typicode.com/todos?_limit=<число з TextInput> та оновлювати список tasks.
  Приклад запиту: якщо у TextInput введено 5, URL буде https://jsonplaceholder.typicode.com/todos?_limit=5
- Відобразити:
    - повідомлення про завантаження, коли loading === true;
    - повідомлення про помилку, якщо error не порожній;
    - список завдань через FlatList, показуючи title кожного елемента.
*/
import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';

export default function App() {
  const [limit, setLimit] = useState('');
  const [request, setRequest] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (request === null) return;

    let active = true;

    async function getTasks() {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/todos?_limit=' + request.limit
        );

        if (!response.ok) {
          throw new Error('Не вдалося завантажити завдання');
        }

        const data = await response.json();

        if (active) {
          setTasks(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Не вдалося завантажити завдання');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    getTasks();

    return () => {
      active = false;
    };
  }, [request]);

  function loadTasks() {
    const number = Number(limit.trim());

    if (!/^\d+$/.test(limit.trim()) || !Number.isSafeInteger(number) || number < 1) {
      setError('Введіть ціле число більше нуля');
      return;
    }

    setTasks([]);
    setError('');
    setLoading(true);
    setRequest({ limit: number });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Список завдань</Text>
      <TextInput
        style={styles.input}
        placeholder="Кількість завдань"
        keyboardType="numeric"
        value={limit}
        onChangeText={setLimit}
      />
      <Button title="Завантажити" onPress={loadTasks} disabled={loading} />

      {loading && <Text style={styles.message}>Завантаження...</Text>}
      {error !== '' && <Text style={styles.error}>{error}</Text>}

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <Text style={styles.item}>{item.title}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    padding: 12,
    borderRadius: 6,
    marginBottom: 12,
  },
  message: {
    marginVertical: 12,
  },
  error: {
    marginVertical: 12,
    color: '#c00',
  },
  item: {
    paddingVertical: 12,
    borderBottomColor: '#ddd',
    borderBottomWidth: 1,
  },
});
