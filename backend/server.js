import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/db.js';
import healthRoutes from './routes/healthRoutes.js';

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//DB Connection
connectDB();

// API routes
app.use('/api/health', healthRoutes);
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'ApplyTrack API is running!',
  });
});

app.listen(PORT, () => {
  console.log(`ApplyTrack server running on port ${PORT}`);
});
