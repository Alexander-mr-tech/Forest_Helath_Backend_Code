import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import sequelize from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import feedbackRoutes from './routes/feedbackRoutes.js';
import mobileImagesRoutes from "./routes/mobileImagesRoutes.js";
import healthResultsRoutes from './routes/healthResultsRoutes.js';
import processesRoutes from './routes/processesRoutes.js';
import backupRoutes from './routes/backupRoutes.js';
import sapFlowRoutes from './routes/sapFlowRoutes.js';
import dendrometerRoutes from './routes/dendrometerRoutes.js';
import fileTestRoutes from './routes/fileTestRoutes.js';
import nodeRecordRoutes from './routes/nodeRecordRoutes.js';
import fs from 'fs';
import plotRoutes from './routes/plotRoutes.js';
import './models/treeAssessmentModel.js';
import treeAssessmentRoutes from './routes/treeAssessmentRoutes.js';
import treeRoutes from './routes/treeImageRoutes.js';


dotenv.config();

// Initialize the app
const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Parse JSON bodies

// Ensure 'uploads' and 'profile_images' directories exist
const uploadsDir = './uploads_model_images';
const profileImagesDir = './profile_images';
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
if (!fs.existsSync(profileImagesDir)) {
  fs.mkdirSync(profileImagesDir, { recursive: true });
}

// Serve static files (images)
app.use('/uploads_model_images', express.static(path.join(process.cwd(), 'uploads_model_images')));
app.use("/profile_images", express.static(path.join(process.cwd(), process.env.PROFILE_IMAGES_DIR || "profile_images")));

// Use the routes
app.use('/api', plotRoutes);
app.use('/api', mobileImagesRoutes);
app.use('/api', feedbackRoutes);
app.use('/api', authRoutes);
app.use('/api', processesRoutes);
app.use('/api', healthResultsRoutes);
app.use('/api', sapFlowRoutes);
app.use('/api', backupRoutes);
app.use('/api', dendrometerRoutes);
app.use('/api', nodeRecordRoutes);
app.use('/api', fileTestRoutes);
app.use('/api', treeRoutes);
app.use('/api', treeAssessmentRoutes);
// Sync database and start the server
sequelize.sync()
  .then(() => {
    console.log('Database synced');
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Error syncing database:', err);
  });

export default app;
