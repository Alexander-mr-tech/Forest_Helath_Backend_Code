// routes/plotRoutes.js
import express from 'express';
import plotController from '../controllers/plotController.js'; // Import your controller

const router = express.Router();

// Define the routes for Plot CRUD operations
router.get('/plots', plotController.getAllPlots); // Get all plots
router.get('/plots/:id', plotController.getPlotById); // Get a single plot by ID
router.post('/plots', plotController.createPlot); // Create a new plot
router.put('/plots/:id', plotController.updatePlot); // Update a plot by ID
router.delete('/plots/:id', plotController.deletePlot); // Delete a plot by ID

export default router;
