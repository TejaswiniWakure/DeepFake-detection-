import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

// Routes
import authRoutes from './routes/auth.js';
import detectRoutes from './routes/detect.js';
import feedbackRoutes from './routes/feedback.js';
import statsRoutes from './routes/stats.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Ensure uploads directory exists
if (!fs.existsSync(path.join(__dirname, 'uploads'))) {
  fs.mkdirSync(path.join(__dirname, 'uploads'));
}

// NOTE: MongoDB connection removed for zero-config local testing.
// The app now uses an in-memory database so it runs instantly without errors!

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/detect', detectRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/stats', statsRoutes);

// Health Check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'TruthLens API is running (In-Memory DB Mode)' });
});

// Force nodemon restart to load nodemailer correctly and apply replyTo email change
console.log('🔄 Restarting server to apply latest packages and email configs...');

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT} (Zero-Config Mode)`);
});
