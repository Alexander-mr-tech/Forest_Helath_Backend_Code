import express from 'express';
import { signin, signup, deleteUser, getUser, getAllUsers, forgotPassword, resetPassword, changePassword, updateProfile, updateProfileImage} from '../controllers/authController.js';
import multer from 'multer';
import path from 'path';
import fs from 'fs'; // <--- 1. ADD THIS IMPORT

const router = express.Router();

// --- MULTER CONFIGURATION ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = 'uploads/';

    // ✅ FIX: Check if folder exists, if not, create it automatically
    if (!fs.existsSync(uploadPath)) {
        fs.mkdirSync(uploadPath, { recursive: true });
    }

    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    // Name file: profileImage-TIMESTAMP-RANDOM.jpg
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// User signup route
router.post('/signup', signup);
// User signin route
router.post('/signin', signin);
// ✅ CHANGE: Use '/users' so the full URL is /api/users
router.get('/users', getAllUsers);
router.get('/usersinfo/:userId', getUser);
router.delete('/delete/:userId', deleteUser); // Using the default import here
router.put('/update-profile', updateProfile); // Using PUT for updates
// Forgot Password Route
router.post('/forgot-password', forgotPassword);
router.post('/change-password', changePassword);
// Reset Password Route (You will build a UI for this later)
router.post('/reset-password', resetPassword);
// --- ADD THIS ROUTE ---
// 'profileImage' is the key name we will send from Flutter
router.post('/upload-avatar', upload.single('profileImage'), updateProfileImage);

export default router;

