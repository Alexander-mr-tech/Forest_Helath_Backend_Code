// src/routes/backupRoutes.js
import express from 'express';
import { getBackups, addBackup } from '../controllers/backupController.js';

const router = express.Router();

// Route to get all Backup data
router.get('/backup', getBackups);

// Route to add new Backup data
router.post('/backup', addBackup);

export default router;
