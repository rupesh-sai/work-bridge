import express from 'express';
import connectDB from './config/db.js';
import dotenv from 'dotenv';
import helmet from 'helmet';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const uri = process.env.URI;

connectDB(uri)

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(helmet())

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});