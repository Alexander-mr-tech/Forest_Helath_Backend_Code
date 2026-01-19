import express from 'express';
import { addFeedback, getAllFeedback } from '../controllers/feedbackController.js';

const router = express.Router();

// POST → Add feedback
router.post('/feedback', addFeedback);

// GET → Retrieve all feedback
router.get('/feedback', getAllFeedback);

export default router;
