import express from 'express';

import {
  createInterview,
  getInterviews,
  getInterviewById,
  updateInterview,
  deleteInterview,
} from '../controllers/interviewController.js';

import protect from '../middleware/authMiddleware.js';

const router = express.Router();

// Protect all interview routes
router.use(protect);

// Create an interview
router.post('/', createInterview);

// Get all interviews
router.get('/', getInterviews);

// Get one interview
router.get('/:id', getInterviewById);

// Update an interview
router.put('/:id', updateInterview);

// Delete an interview
router.delete('/:id', deleteInterview);

export default router;
