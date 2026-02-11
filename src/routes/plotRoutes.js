// // routes/plotRoutes.js
// import express from 'express';
// import plotController from '../controllers/plotController.js'; // Import your controller

// const router = express.Router();

// // Define the routes for Plot CRUD operations
// router.get('/plots', plotController.getAllPlots); // Get all plots
// router.get('/plots/:id', plotController.getPlotById); // Get a single plot by ID
// router.post('/plots', plotController.createPlot); // Create a new plot
// router.put('/plots/:id', plotController.updatePlot); // Update a plot by ID
// router.delete('/plots/:id', plotController.deletePlot); // Delete a plot by ID

// export default router;


// new modify

// routes/plotRoutes.js
import express from 'express';
import {
  getAllPlots,
  getPlotById,
  createPlot,
  assignPlot,
  completePlot,
  updatePlot,
  deletePlot
} from '../controllers/plotController.js';

const router = express.Router();

router.get('/plots', getAllPlots);
router.get('/plots/:id', getPlotById);

router.post('/plots', createPlot);

router.put('/plots/:id/assign', assignPlot);
router.put('/plots/:id/complete', completePlot);

router.put('/plots/:id', updatePlot);
router.delete('/plots/:id', deletePlot);

export default router;
