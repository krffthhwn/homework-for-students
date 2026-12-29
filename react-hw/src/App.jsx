/*
Отримання та відображення завдання з API:
Редагувати App компонент, 
який виконує запит до API https://jsonplaceholder.typicode.com/todos/1
і відображає дані завдання.

Вимоги:
- Використати useEffect для виконання запиту при першому рендері компонента.
- Створити три стани за допомогою useState:
    - task — для збереження отриманого завдання;
    - error — для обробки помилок при запиті;
    - loading — для індикації завантаження даних.
- Відобразити:
    - повідомлення про завантаження, коли loading === true;
    - повідомлення про помилку, якщо error не порожній;
    - інформацію про завдання, коли task успішно отриманий.
- Використати fetch для запиту до API.
*/

import React from 'react'
import './App.css'

function App() {
  const [task, setTask] = React.useState(null);
  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const controller = new AbortController();

    async function loadTask() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos/1', {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error(`Помилка HTTP: ${response.status}`);
        }

        const data = await response.json();
        setTask(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Не вдалося завантажити завдання');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadTask();
    return () => controller.abort();
  }, []);

  return (
    <div className="container">
      <h1>React Homework</h1>
      {loading && <p>Завантаження...</p>}
      {error && <p role="alert">Помилка: {error}</p>}
      {task && !loading && !error && (
        <section className="task">
          <h2>{task.title}</h2>
          <p>ID завдання: {task.id}</p>
          <p>ID користувача: {task.userId}</p>
          <p>Статус: {task.completed ? 'Виконано' : 'Не виконано'}</p>
        </section>
      )}
    </div>
  );
}

export default App;
