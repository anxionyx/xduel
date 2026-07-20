#!/usr/bin/env node

import express from 'express';
import open from 'open';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.static(path.join(__dirname, '../public')));

const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
  const url = `http://localhost:${PORT}`;
  console.log(`🎮 Launching game at ${url}...`);
  await open(url);
});
