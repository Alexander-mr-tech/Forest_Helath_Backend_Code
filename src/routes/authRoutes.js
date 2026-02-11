// import express from "express";
// import {signin, signup, deleteUser, getUser, getAllUsers,
//   forgotPassword, resetPassword, changePassword,
//   updateProfile, updateProfileImage, removeProfileImage
// } from "../controllers/authController.js";

// import multer from "multer";
// import path from "path";
// import fs from "fs";
// import authMiddleware from "../middleware/auth.js";


// const router = express.Router();

// // --- MULTER CONFIGURATION ---
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     const dir = process.env.PROFILE_IMAGES_DIR || "profile_images";
//     const uploadPath = path.join(process.cwd(), dir);

//     if (!fs.existsSync(uploadPath)) {
//       fs.mkdirSync(uploadPath, { recursive: true });
//     }

//     cb(null, uploadPath);
//   },
//   filename: (req, file, cb) => {
//     const ext = path.extname(file.originalname).toLowerCase();
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     cb(null, `profile-${uniqueSuffix}${ext}`);
//   },
// });

// const fileFilter = (req, file, cb) => {
//   const ext = path.extname(file.originalname).toLowerCase();

//   const allowedMime = new Set([
//     "image/jpeg",
//     "image/png",
//     "image/webp",
//     "image/jpg", // just in case
//   ]);

//   const allowedExt = new Set([".jpg", ".jpeg", ".png", ".webp"]);

//   // some clients send application/octet-stream; allow if extension is correct
//   const looksLikeImage =
//     allowedMime.has(file.mimetype) || (file.mimetype === "application/octet-stream" && allowedExt.has(ext));

//   if (!looksLikeImage) {
//     return cb(new Error("Only jpg/jpeg/png/webp allowed"), false);
//   }

//   cb(null, true);
// };


// const upload = multer({
//   storage,
//   fileFilter,
//   limits: { fileSize: Number(process.env.MAX_PROFILE_IMAGE_SIZE || 2097152) },
// });

// // routes
// router.post("/signup", signup);
// router.post("/signin", signin);

// router.get("/users", getAllUsers);
// router.get("/usersinfo/:userId", getUser);
// router.delete("/delete/:userId", deleteUser);

// router.put("/update-profile", authMiddleware, updateProfile);
// router.post("/forgot-password", forgotPassword);
// router.post("/change-password", authMiddleware, changePassword);
// router.post("/reset-password", resetPassword);

// // ✅ secure image routes
// router.post("/profile_image", authMiddleware, upload.single("profileImage"), updateProfileImage);
// router.delete("/profile_image", authMiddleware, removeProfileImage);
// router.post(
//   "/profile_image",
//   authMiddleware,
//   (req, res, next) => {
//     upload.single("profileImage")(req, res, (err) => {
//       if (err) return res.status(400).json({ error: err.message });
//       next();
//     });
//   },
//   updateProfileImage
// );

// export default router;

import express from "express";
import {
  signin, signup, deleteUser, getUser, getAllUsers,
  forgotPassword, resetPassword, changePassword,
  updateProfile, updateProfileImage, removeProfileImage
} from "../controllers/authController.js";

import multer from "multer";
import path from "path";
import fs from "fs";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

// --- MULTER CONFIGURATION ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = process.env.PROFILE_IMAGES_DIR || "profile_images";
    const uploadPath = path.join(process.cwd(), dir);

    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }

    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const userId = req.user?.id || "user"; // ✅ user-based filename
    cb(null, `profile-${userId}-${Date.now()}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();

  const allowedMime = new Set([
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/jpg",
  ]);

  const allowedExt = new Set([".jpg", ".jpeg", ".png", ".webp"]);

  const looksLikeImage =
    allowedMime.has(file.mimetype) ||
    (file.mimetype === "application/octet-stream" && allowedExt.has(ext));

  if (!looksLikeImage) {
    return cb(new Error("Only jpg/jpeg/png/webp allowed"), false);
  }

  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: Number(process.env.MAX_PROFILE_IMAGE_SIZE || 2097152) },
});

// routes
router.post("/signup", signup);
router.post("/signin", signin);

router.get("/users", getAllUsers);
router.get("/usersinfo/:userId", getUser);
router.delete("/delete/:userId", deleteUser);

router.put("/update-profile", authMiddleware, updateProfile);
router.post("/forgot-password", forgotPassword);
router.post("/change-password", authMiddleware, changePassword);
router.post("/reset-password", resetPassword);

// ✅ secure image routes (ONLY ONE POST ROUTE)
router.post(
  "/profile_image",
  authMiddleware,
  (req, res, next) => {
    upload.single("profileImage")(req, res, (err) => {
      if (err) return res.status(400).json({ error: err.message });
      next();
    });
  },
  updateProfileImage
);

router.delete("/profile_image", authMiddleware, removeProfileImage);

export default router;
