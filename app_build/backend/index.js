import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

// Initialize Gemini Client
const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'mock-key');

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'StudyMate AI Backend' });
});

app.post('/api/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded.' });
    }
    // TODO: Upload to storage (Firebase later)
    console.log(`Received file: ${req.file.originalname}`);
    
    res.json({
      message: 'File uploaded successfully',
      fileId: `file_${Date.now()}`,
      name: req.file.originalname,
      status: 'processing'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error during upload.' });
  }
});

app.post('/api/generate', async (req, res) => {
  try {
    const { fileId, type, language = 'id' } = req.body;
    // type could be 'quiz', 'flashcards', 'summary'
    
    // Simulate Gemini API processing time
    setTimeout(() => {
      res.json({
        type,
        content: `Generated ${type} for file ${fileId} in ${language} using Gemini API.`,
        mockData: true
      });
    }, 1500);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to generate content.' });
  }
});

app.listen(port, () => {
  console.log(`StudyMate AI Backend running on port ${port}`);
});
