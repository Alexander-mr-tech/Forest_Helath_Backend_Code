// src/routes/nodeRecordRoutes.js
import express from 'express';
import {
  getNodeRecords,
  getNodeRecordById,
  addNodeRecord,
  updateNodeRecord,
  deleteNodeRecord,
} from '../controllers/nodeRecordController.js';

const router = express.Router();

router.get('/node-records', getNodeRecords);
router.get('/node-records/:id', getNodeRecordById);
router.post('/node-records', addNodeRecord);
router.put('/node-records/:id', updateNodeRecord);
router.delete('/node-records/:id', deleteNodeRecord);

export default router;
