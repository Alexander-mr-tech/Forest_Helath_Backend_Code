// src/routes/sapFlowRoutes.js
import express from 'express';
import { getSapFlow, addSapFlow } from '../controllers/sapFlowController.js';
const router = express.Router();

router.get('/sapflow', getSapFlow);
router.post('/sapflow', addSapFlow);

export default router;
