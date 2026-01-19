// src/routes/fileTestRoutes.js
import express from 'express';
import { getFiles, uploadFiles, upload } from '../controllers/fileTestController.js';

const router = express.Router();

// GET all file entries
router.get('/files', getFiles);

// POST upload new files
// Upload both fields at once — supports form-data with `text_file` and/or `html_file`
router.post(
  '/files/upload',
  upload.fields([
    { name: 'text_file', maxCount: 1 },
    { name: 'html_file', maxCount: 1 },
  ]),
  uploadFiles
);

export default router;
