const { getTasks, addTask } = require('../../../lib/tasks');

module.exports = function handler(req, res) {
  if (req.method === 'GET') {
    return res.status(200).json(getTasks());
  }

  if (req.method === 'POST') {
    const { text } = req.body || {};
    if (!text) return res.status(400).json({ error: 'text is required' });
    const t = addTask(text);
    return res.status(201).json(t);
  }

  res.setHeader('Allow', ['GET', 'POST']);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
