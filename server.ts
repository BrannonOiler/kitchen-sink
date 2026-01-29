import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

//! Workaround for ES modules to get __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//? Initialize Express app
const app = express();

//# Basic root route
app.get('/', (_, res) => {
  res.send(`
    <h1>Welcome to the Kitchen Sink App</h1>
    <ul>
      <li><a href="/vanilla/">Vanilla JavaScript App</a></li>
      <li><a href="/react/">React App</a></li>
    </ul>
  `);
});

//# Vanilla JavaScript app at /vanilla
app.use('/vanilla', express.static('vanilla'));
app.get('/vanilla/', (_, res) => {
  res.sendFile(__dirname + '/vanilla/index.html');
});

//# React app at /react
app.use('/react', express.static(path.join(__dirname, 'react', 'dist')));
app.get('/react/', (_, res) => {
  res.sendFile(path.join(__dirname, 'react', 'dist', 'index.html'));
});

//? Start the server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
