const { deleteTask, toggleTask } = require('../../../lib/tasks');

module.exports = function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'DELETE') {
    const ok = deleteTask(id);
    if (ok) return res.status(200).json({ ok: true });
    return res.status(404).json({ error: 'not found' });
  }

  if (req.method === 'PATCH') {
    const t = toggleTask(id);
    if (t) return res.status(200).json(t);
    return res.status(404).json({ error: 'not found' });
  }

  res.setHeader('Allow', ['DELETE', 'PATCH']);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
