// src/controllers/processesController.js
import { success, error } from '../utils/response.js';  // Import response helpers
import Processes from '../models/processesModel.js';

// Controller function to handle getting all Processes
export const getProcesses = async (req, res) => {
  try {
    const processes = await Processes.findAll();
    success(res, 'Fetched all processes', processes, 200);
  } catch (err) {
    console.error('Error fetching processes:', err);
    error(res, 'Failed to fetch processes', 500, err.message);
  }
};

// Controller function to handle adding a new Process
export const addProcess = async (req, res) => {
  const { description, param1, param2, param3, param4, param5, result1, result2, result3, process_owner, process_id } = req.body;

  if (!description || !param1 || !param2 || !param3 || !param4 || !param5) {
    return error(res, 'Missing required fields', 400);
  }

  try {
    const newProcess = await Processes.create({
      description,
      param1,
      param2,
      param3,
      param4,
      param5,
      result1,
      result2,
      result3,
      process_owner,
      process_id,
    });
    success(res, 'Process created successfully', newProcess, 201);
  } catch (err) {
    console.error('Error creating process:', err);
    error(res, 'Failed to add process', 500, err.message);
  }
};
