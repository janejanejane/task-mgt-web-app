const fs = require('fs');
const path = require('path');

const FILE = process.env.TASKS_FILE || path.join(process.cwd(), 'data', 'tasks.json');

function ensureFile() {
  const dir = path.dirname(FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(FILE)) fs.writeFileSync(FILE, JSON.stringify({ tasks: [], nextId: 1 }, null, 2));
}

function readStore() {
  ensureFile();
  const raw = fs.readFileSync(FILE, 'utf8');
  return JSON.parse(raw);
}

function writeStore(store) {
  fs.writeFileSync(FILE, JSON.stringify(store, null, 2));
}

function getTasks() {
  const store = readStore();
  return store.tasks;
}

function addTask(text) {
  const store = readStore();
  const id = String(store.nextId++);
  const t = { id, text, completed: false };
  store.tasks.push(t);
  writeStore(store);
  return t;
}

function deleteTask(id) {
  const store = readStore();
  const idx = store.tasks.findIndex((t) => t.id === id);
  if (idx === -1) return false;
  store.tasks.splice(idx, 1);
  writeStore(store);
  return true;
}

function toggleTask(id) {
  const store = readStore();
  const t = store.tasks.find((x) => x.id === id);
  if (!t) return null;
  t.completed = !t.completed;
  writeStore(store);
  return t;
}

module.exports = { getTasks, addTask, deleteTask, toggleTask };
