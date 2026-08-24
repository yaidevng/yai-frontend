const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'web' });
});

app.get('/', (req, res) => {
  res.json({ message: 'Young Africa Innovates Web', status: 'running' });
});

app.listen(PORT, () => {
  console.log('web listening on port ' + PORT);
});
