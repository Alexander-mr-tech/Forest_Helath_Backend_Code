// src/routes/dendrometerRoutes.js
import express from 'express';
import {
  getDendrometers,
  getDendrometerById,
  addDendrometer,
  updateDendrometer,
  deleteDendrometer,
} from '../controllers/dendrometerController.js';

const router = express.Router();

router.get('/dendrometers', getDendrometers);
router.get('/dendrometers/:id', getDendrometerById);
router.post('/dendrometers', addDendrometer);
router.put('/dendrometers/:id', updateDendrometer);
router.delete('/dendrometers/:id', deleteDendrometer);

export default router;
