// import express from 'express';
// import multer from 'multer';
// import path from 'path';
// import fs from 'fs';
// import { analyzeTree } from '../controllers/treeImageController.js';

// const router = express.Router();

// const uploadDir = './uploads_model_images';
// if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, uploadDir),
//   filename: (req, file, cb) =>
//     cb(null, 'model-' + Date.now() + path.extname(file.originalname)),
// });

// const upload = multer({ storage });

// router.post(
//   '/analyze',
//   upload.fields([
//     { name: 'close_image', maxCount: 1 },
//     { name: 'far_image', maxCount: 1 },
//   ]),
//   analyzeTree
// );

// export default router;

import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { analyzeTree } from '../controllers/treeImageController.js';

const router = express.Router();

const uploadDir = 'uploads_model_images';
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const prefix = file.fieldname === 'close_image' ? 'close' : 'far';
    cb(null, `${prefix}-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  },
});

const upload = multer({ storage });

router.post(
  '/analyze',
  upload.fields([
    { name: 'close_image', maxCount: 1 },
    { name: 'far_image', maxCount: 1 },
  ]),
  analyzeTree
);

export default router;
