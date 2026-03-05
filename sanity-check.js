async function run() {
  try {
    const fetchFn = typeof fetch === 'function' ? fetch : (await import('node-fetch')).default;
    const res = await fetchFn('http://localhost:3000/api/tasks');
    console.log('Status:', res.status);
    const data = await res.json();
    console.log('Response:', data);
  } catch (err) {
    console.error('Error connecting to server:', err.message || err);
    process.exit(1);
  }
}

run();
