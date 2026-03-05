import { useEffect, useState } from 'react';

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  async function fetchTasks() {
    const res = await fetch('/api/tasks');
    const data = await res.json();
    setTasks(data);
  }

  async function addTask(e) {
    e.preventDefault();
    if (!text.trim()) return;
    const res = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    const newTask = await res.json();
    setTasks((t) => [...t, newTask]);
    setText('');
  }

  async function removeTask(id) {
    await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
    setTasks((t) => t.filter((x) => x.id !== id));
  }

  async function toggleTask(id) {
    const res = await fetch(`/api/tasks/${id}`, { method: 'PATCH' });
    const updated = await res.json();
    setTasks((t) => t.map((x) => (x.id === id ? updated : x)));
  }

  return (
    <main className="container">
      <h1>Task Manager</h1>
      <form onSubmit={addTask} className="task-form">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="New task" />
        <button type="submit">Add</button>
      </form>

      <ul className="tasks">
        {tasks.map((task) => (
          <li key={task.id} className={task.completed ? 'done' : ''}>
            <label>
              <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} />
              <span>{task.text}</span>
            </label>
            <button className="delete" onClick={() => removeTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <style jsx>{`
        .container { max-width: 640px; margin: 40px auto; padding: 0 16px; }
        .task-form { display:flex; gap:8px; margin-bottom:16px }
        input[type='text'], input { flex:1; padding:8px }
        button { padding:8px 12px }
        .tasks { list-style:none; padding:0 }
        li { display:flex; align-items:center; justify-content:space-between; padding:8px 0; border-bottom:1px solid #eee }
        li.done span { text-decoration: line-through; color:#888 }
        .delete { background:transparent; border:1px solid #e00; color:#e00 }
      `}</style>
    </main>
  )
}
