import express from 'express';
import { createTreeAssessment, getTreeAssessments } from '../controllers/treeAssessmentController.js';

const router = express.Router();

router.post('/tree-assessments', createTreeAssessment);
router.get('/tree-assessments', getTreeAssessments);

export default router;
