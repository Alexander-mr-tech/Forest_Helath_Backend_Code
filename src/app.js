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
import treeRoutes from './routes/treeImageRoutes.js';
import plotRoutes from './routes/plotRoutes.js'; 


dotenv.config();

// ✅ 1. INITIALIZE APP FIRST
const app = express();

// ✅ 2. MIDDLEWARE
app.use(cors()); // Allow cross-origin requests
app.use(express.json()); // Parse JSON bodies (replaces bodyParser.json)

// ✅ 3. STATIC FILES (IMAGES)
// Serve 'uploads' folder (Pro fix: use process.cwd() to find root folder)
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));
// Serve 'img' folder
app.use('/img', express.static(path.join(process.cwd(), 'img'))); 


if (!fs.existsSync('./uploads')) {
    fs.mkdirSync('./uploads');
}

app.use('/uploads', express.static('uploads'));

// Use the routes
app.use('/api', treeRoutes);
// ✅ 4. ROUTES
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
app.use('/api', plotRoutes);


// ✅ 5. DATABASE SYNC & SERVER START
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
