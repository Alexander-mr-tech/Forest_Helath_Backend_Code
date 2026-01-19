// src/routes/healthResultsRoutes.js
import express from 'express';
import { getHealthResults, addHealthResult } from '../controllers/healthResultsController.js';

const router = express.Router();

// Route to get all HealthResults data
router.get('/healthresults', getHealthResults);

// Route to add new HealthResult data
router.post('/healthresults', addHealthResult);

export default router;
