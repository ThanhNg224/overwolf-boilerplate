import dotenv from 'dotenv';
dotenv.config({ quiet: true });

import express from 'express';
import router from './lib/router';

const { PORT = 3001 } = process.env;

const app = express();

app.use(express.json());
app.use('/api', router);

app.all(/.*/, (_req, res) => {
  res.send('<h1>Welcome to the server</h1>');
});

app.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}`);
});
