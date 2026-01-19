// src/controllers/backupController.js
import { success, error } from '../utils/response.js';  // Import response helpers
import Backup from '../models/backupModel.js';

// Controller function to handle getting all Backup data
export const getBackups = async (req, res) => {
  try {
    const backups = await Backup.findAll();
    success(res, 'Fetched all backups', backups, 200);
  } catch (err) {
    console.error('Error fetching backups:', err);
    error(res, 'Failed to fetch backups', 500, err.message);
  }
};

// Controller function to handle adding a new Backup entry
export const addBackup = async (req, res) => {
  const { android_id, mobile_image_id, reference_object_circumference, original_image, canopy, trunk, far_image, distance, close_image, latitude, longitude, date_time, height, biomass, carbon_content, total_carbon_absorbed, health_results_id } = req.body;

  if (!android_id || !mobile_image_id || !reference_object_circumference || !original_image) {
    return error(res, 'Missing required fields', 400);
  }

  try {
    const newBackup = await Backup.create({
      android_id,
      mobile_image_id,
      reference_object_circumference,
      original_image,
      canopy,
      trunk,
      far_image,
      distance,
      close_image,
      latitude,
      longitude,
      date_time,
      height,
      biomass,
      carbon_content,
      total_carbon_absorbed,
      health_results_id,
    });
    success(res, 'Backup created successfully', newBackup, 201);
  } catch (err) {
    console.error('Error creating backup:', err);
    error(res, 'Failed to add backup', 500, err.message);
  }
};
