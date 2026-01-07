import express from "express";
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

// Serve static files from public directory
app.use(express.static(join(__dirname, 'public')));

// JSON middleware
app.use(express.json());

const router = express.Router();

// Root route serves the chat interface
app.get("/", (req, res) => {
  res.sendFile(join(__dirname, 'public', 'index.html'));
});

app.use("/chat", router);

export default app;