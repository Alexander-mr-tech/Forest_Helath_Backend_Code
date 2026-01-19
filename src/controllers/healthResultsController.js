// src/controllers/healthResultsController.js
import { success, error } from '../utils/response.js';  // Import response helpers
import HealthResults from '../models/healthResultsModel.js';

// Controller function to handle getting all HealthResults
export const getHealthResults = async (req, res) => {
  try {
    const healthResults = await HealthResults.findAll();
    success(res, 'Fetched all health results', healthResults, 200);
  } catch (err) {
    console.error('Error fetching health results:', err);
    error(res, 'Failed to fetch health results', 500, err.message);
  }
};

// Controller function to handle adding new HealthResult
export const addHealthResult = async (req, res) => {
  const { estimated_diameter, height, distance, volume, carbon_content, total_carbon_absorbed, original_image, mobile_image_id } = req.body;

  if (!estimated_diameter || !height || !distance || !volume || !carbon_content || !total_carbon_absorbed) {
    return error(res, 'Missing required fields', 400);
  }

  try {
    const newHealthResult = await HealthResults.create({
      estimated_diameter,
      height,
      distance,
      volume,
      carbon_content,
      total_carbon_absorbed,
      original_image,
      mobile_image_id,
    });
    success(res, 'Health result created successfully', newHealthResult, 201);
  } catch (err) {
    console.error('Error creating health result:', err);
    error(res, 'Failed to add health result', 500, err.message);
  }
};
