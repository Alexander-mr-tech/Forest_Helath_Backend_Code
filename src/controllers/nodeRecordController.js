// src/controllers/nodeRecordController.js
import NodeRecord from '../models/nodeRecordModel.js';

// GET /api/node-records
export const getNodeRecords = async (_req, res) => {
  try {
    const data = await NodeRecord.findAll({ order: [['idnode_complete_records', 'DESC']] });
    res.status(200).json({ status: 'success', data });
  } catch (err) {
    console.error('Error fetching node records:', err);
    res.status(500).json({ status: 'error', message: 'Failed to fetch node records' });
  }
};

// GET /api/node-records/:id
export const getNodeRecordById = async (req, res) => {
  try {
    const row = await NodeRecord.findByPk(req.params.id);
    if (!row) return res.status(404).json({ status: 'error', message: 'Record not found' });
    res.status(200).json({ status: 'success', data: row });
  } catch (err) {
    console.error('Error fetching node record:', err);
    res.status(500).json({ status: 'error', message: 'Failed to fetch node record' });
  }
};

// POST /api/node-records
export const addNodeRecord = async (req, res) => {
  try {
    const created = await NodeRecord.create({ ...req.body });
    res.status(201).json({ status: 'success', data: created });
  } catch (err) {
    console.error('Error creating node record:', err);
    res.status(500).json({ status: 'error', message: 'Failed to create node record' });
  }
};

// PUT /api/node-records/:id
export const updateNodeRecord = async (req, res) => {
  try {
    const row = await NodeRecord.findByPk(req.params.id);
    if (!row) return res.status(404).json({ status: 'error', message: 'Record not found' });

    await row.update({ ...req.body });
    res.status(200).json({ status: 'success', data: row });
  } catch (err) {
    console.error('Error updating node record:', err);
    res.status(500).json({ status: 'error', message: 'Failed to update node record' });
  }
};

// DELETE /api/node-records/:id
export const deleteNodeRecord = async (req, res) => {
  try {
    const deleted = await NodeRecord.destroy({
      where: { idnode_complete_records: req.params.id },
    });
    if (!deleted) return res.status(404).json({ status: 'error', message: 'Record not found' });
    res.status(200).json({ status: 'success', message: 'Record deleted' });
  } catch (err) {
    console.error('Error deleting node record:', err);
    res.status(500).json({ status: 'error', message: 'Failed to delete node record' });
  }
};
