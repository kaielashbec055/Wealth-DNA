import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import { readDB, writeDB } from './db.js';

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = 'wealth_dna_secret_key_2026';

app.use(cors());
app.use(express.json());

// 1. Auth API - Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const db = readDB();
  const user = db.users.find(u => u.email === email);

  if (!user || user.password !== password) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }

  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ success: true, token, user });
});

// 2. Auth API - Register
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  const db = readDB();

  if (db.users.find(u => u.email === email)) {
    return res.status(400).json({ success: false, message: 'User already exists' });
  }

  const newUser = {
    id: `usr_${Date.now()}`,
    name,
    email,
    password,
    occupation: 'FinTech Professional',
    city: 'Bengaluru, India',
    monthlyIncome: 85000,
    monthlyExpenses: 42000,
    netWorth: 1840000,
    savingsRate: 50.5,
    creditScore: 785,
    riskTolerance: 'Moderate'
  };

  db.users.push(newUser);
  writeDB(db);

  const token = jwt.sign({ id: newUser.id, email }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ success: true, token, user: newUser });
});

// 3. User Profile API
app.get('/api/user/profile', (req, res) => {
  const db = readDB();
  res.json({ success: true, user: db.users[0] });
});

app.put('/api/user/profile', (req, res) => {
  const { name, occupation, monthlyIncome, monthlyExpenses, creditScore, riskTolerance } = req.body;
  const db = readDB();

  if (db.users.length > 0) {
    db.users[0] = {
      ...db.users[0],
      name,
      occupation,
      monthlyIncome,
      monthlyExpenses,
      creditScore,
      riskTolerance
    };
    writeDB(db);
  }

  res.json({ success: true, user: db.users[0] });
});

// 4. Banks API (5 Sectors)
app.get('/api/banks', (req, res) => {
  const db = readDB();
  res.json({ success: true, banks: db.banks });
});

// 5. AI Advisor Chat Endpoint
app.post('/api/ai/chat', (req, res) => {
  const { prompt, model } = req.body;

  let replyText = "";
  if (model === 'grok-3') {
    replyText = `[Grok-3 Backend Response]: Processed "${prompt}". Your financial parameters show optimal credit score alignment and healthy debt capability.`;
  } else {
    replyText = `[Llama-3.3 Backend Response]: Fast advice for "${prompt}": Keep liquid reserves equivalent to 6 months expenses and compare rates across all 5 bank sectors.`;
  }

  res.json({
    success: true,
    message: {
      id: Date.now().toString(),
      sender: 'ai',
      model,
      text: replyText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Wealth DNA Backend Server running on http://localhost:${PORT}`);
});
