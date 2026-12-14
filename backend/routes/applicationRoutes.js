import express from 'express';

import {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
} from '../controllers/applicationController.js';

import protect from '../middleware/authMiddleware.js';

const router = express.Router();

// All application routes require authentication
router.use(protect);

// Create an application
router.post('/', createApplication);

// Get all applications
router.get('/', getApplications);

// Get one application
router.get('/:id', getApplicationById);

// Update an application
router.put('/:id', updateApplication);

// Delete an application
router.delete('/:id', deleteApplication);

export default router;
