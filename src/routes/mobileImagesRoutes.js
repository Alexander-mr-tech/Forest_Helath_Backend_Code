// src/routes/mobileImagesRoutes.js

import express from "express";
import { getMobileImages, addMobileImage } from "../controllers/mobileImagesController.js";

const router = express.Router();

// Route to get all mobile images
router.get("/mobile_images", getMobileImages);

// Route to add a new mobile image
router.post("/mobile_images", addMobileImage);

export default router;
