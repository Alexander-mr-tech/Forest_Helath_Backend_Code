// src/controllers/dendrometerController.js
import Dendrometer from '../models/dendrometerModel.js';

// Get all dendrometers
export const getDendrometers = async (req, res) => {
  try {
    const dendrometers = await Dendrometer.findAll();
    res.status(200).json(dendrometers);
  } catch (err) {
    console.error('Error fetching dendrometers:', err);
    res.status(500).json({ message: 'Failed to fetch dendrometers' });
  }
};

// Get dendrometer by ID
export const getDendrometerById = async (req, res) => {
  try {
    const dendrometer = await Dendrometer.findByPk(req.params.id);
    if (!dendrometer) {
      return res.status(404).json({ message: 'Dendrometer not found' });
    }
    res.status(200).json(dendrometer);
  } catch (err) {
    console.error('Error fetching dendrometer:', err);
    res.status(500).json({ message: 'Failed to fetch dendrometer' });
  }
};

// Add dendrometer
export const addDendrometer = async (req, res) => {
  try {
    const { location, sensor_address, measurement } = req.body;

    const newDendrometer = await Dendrometer.create({
      location,
      sensor_address,
      measurement,
    });

    res.status(201).json({
      message: 'Dendrometer created successfully',
      data: newDendrometer,
    });
  } catch (err) {
    console.error('Error creating dendrometer:', err);
    res.status(500).json({ message: 'Failed to create dendrometer' });
  }
};

// Update dendrometer
export const updateDendrometer = async (req, res) => {
  try {
    const dendrometer = await Dendrometer.findByPk(req.params.id);
    if (!dendrometer) {
      return res.status(404).json({ message: 'Dendrometer not found' });
    }

    const { location, sensor_address, measurement } = req.body;
    await dendrometer.update({ location, sensor_address, measurement });

    res.status(200).json({
      message: 'Dendrometer updated successfully',
      data: dendrometer,
    });
  } catch (err) {
    console.error('Error updating dendrometer:', err);
    res.status(500).json({ message: 'Failed to update dendrometer' });
  }
};

// Delete dendrometer
export const deleteDendrometer = async (req, res) => {
  try {
    const dendrometer = await Dendrometer.findByPk(req.params.id);
    if (!dendrometer) {
      return res.status(404).json({ message: 'Dendrometer not found' });
    }

    await dendrometer.destroy();
    res.status(200).json({ message: 'Dendrometer deleted successfully' });
  } catch (err) {
    console.error('Error deleting dendrometer:', err);
    res.status(500).json({ message: 'Failed to delete dendrometer' });
  }
};
