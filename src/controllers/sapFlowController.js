// src/controllers/sapFlowController.js
import SapFlow from '../models/sapFlowModel.js';

// GET /sapflow
export const getSapFlow = async (_req, res) => {
  try {
    const sapFlowData = await SapFlow.findAll();
    return res.status(200).json(sapFlowData);
  } catch (err) {
    console.error('Error fetching SapFlow data:', err);
    return res.status(500).json({ error: 'Failed to fetch SapFlow data' });
  }
};

// POST /sapflow
export const addSapFlow = async (req, res) => {
  try {
    if (!req.body || typeof req.body !== 'object') {
      return res.status(400).json({ error: 'Missing JSON body' });
    }

    // Whitelist: only allow columns you defined
    const allowed = [
      'Location','Sensor_Address','SapFlow',
      'Vh_Outer','Vh_Inner','Alpha_Outer','Alpha_Inner',
      'Beta_Outer','Beta_Inner','Tmax_Outer','Tmax_Inner',
      'Pre_Temp_Down_Outer','Max_Temp_Down_Outer','Post_Temp_Down_Outer',
      'Pre_Temp_Upper_Outer','Max_Temp_Upper_Outer','Post_Temp_Upper_Outer',
      'Pre_Temp_Down_Inner','Max_Temp_Down_Inner','Post_Temp_Down_Inner',
      'Pre_Temp_Upper_Inner','Max_Temp_Upper_Inner','Post_Temp_Upper_Inner',
      'SWC_Outer','SWC_Inner','Heat_Capacity_Outer','Heat_Capacity_Inner',
      'Pulse_Energy','Pulse_Duration','Time'
    ];
    const payload = Object.fromEntries(
      Object.entries(req.body).filter(([k]) => allowed.includes(k))
    );

    const newSapFlow = await SapFlow.create(payload, { returning: true });
    return res.status(201).json(newSapFlow);
  } catch (err) {
    // Surface useful PG details
    const details = err?.parent?.detail || err?.message;
    console.error('Error creating SapFlow:', err);
    return res.status(500).json({ error: 'Failed to add SapFlow data', details });
  }
};
