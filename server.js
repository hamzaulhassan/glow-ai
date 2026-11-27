import 'dotenv/config';
import express from 'express';
import { GoogleGenAI } from '@google/genai';

const app = express();
app.set('trust proxy', 1);
app.use(express.json());
app.use(express.static('public'));

const ai = new GoogleGenAI({  apiKey: process.env.GEMINI_API_KEY});


const DAILY_LIMIT = 5;
const usage = new Map();
function allowed(ip) {
  const today = new Date().toDateString();
  const rec = usage.get(ip);
  if (!rec || rec.day !== today) {
    usage.set(ip, { day: today, count: 1 });
    return true;
  }
  if (rec.count >= DAILY_LIMIT) return false;
  rec.count++;
  return true;
}

app.post('/api/generate', async (req, res) => {
  if (!allowed(req.ip)) {
    return res.status(429).json({ error: 'Aaj ki free limit khatam. Kal dobara try karo.' });
  }
  const { type, language, details } = req.body;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: `Write a ${type} in ${language}. Details: ${details}. Return only the text.`
    });
    res.json({ text: response.text });
  } catch (e) {
    console.error('ERROR MESSAGE:', e.message);
    res.status(500).json({ error: 'Generation failed' });
  }
});

app.listen(process.env.PORT || 3000, () => console.log('Server chal raha hai http://localhost:3000'));