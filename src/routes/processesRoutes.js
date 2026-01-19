// src/routes/processesRoutes.js
import express from 'express';
import { getProcesses, addProcess } from '../controllers/processesController.js';

const router = express.Router();

// Route to get all Processes data
router.get('/processes', getProcesses);

// Route to add new Process data
router.post('/processes', addProcess);

export default router;
