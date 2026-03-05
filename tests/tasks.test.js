const assert = require('assert');
const fs = require('fs');
const path = require('path');

// Use a test file to avoid clobbering dev data
const TEST_FILE = path.join(__dirname, '..', 'data', 'tasks.test.json');
process.env.TASKS_FILE = TEST_FILE;

const { getTasks, addTask, toggleTask, deleteTask } = require('../lib/tasks');

function resetTestFile() {
  if (fs.existsSync(TEST_FILE)) fs.unlinkSync(TEST_FILE);
}

resetTestFile();

test('addTask and getTasks', () => {
  const t = addTask('unit test task');
  assert.strictEqual(t.text, 'unit test task');
  const all = getTasks();
  assert.strictEqual(Array.isArray(all), true);
  assert.ok(all.find(x => x.id === t.id));
});

test('toggleTask toggles completed', () => {
  const t = addTask('to toggle');
  const toggled = toggleTask(t.id);
  assert.strictEqual(toggled.completed, true);
  const toggled2 = toggleTask(t.id);
  assert.strictEqual(toggled2.completed, false);
});

test('deleteTask removes task', () => {
  const t = addTask('to delete');
  const ok = deleteTask(t.id);
  assert.strictEqual(ok, true);
  const all = getTasks();
  assert.strictEqual(all.find(x => x.id === t.id), undefined);
});

// cleanup
resetTestFile();
