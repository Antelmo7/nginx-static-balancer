import express from 'express';
const app = express();

app.get('/', (req, res) => {
  res.send('Test endpoint');
});

app.listen(3000, () => {
  console.log('Server listening on http:localhost:3000');
});