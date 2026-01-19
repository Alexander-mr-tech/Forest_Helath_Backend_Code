import express from 'express';
import multer from 'multer';
import path from 'path';
// Import the specific function from the controller
import { analyzeTree } from '../controllers/treeImangeController.js'; 

const router = express.Router();

const storage = multer.diskStorage({
    destination: './uploads/',
    filename: (req, file, cb) => {
        cb(null, 'upload-' + Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

router.post('/analyze', 
    upload.fields([{ name: 'close_image' }, { name: 'far_image' }]), 
    analyzeTree
);

// Export using default
export default router;