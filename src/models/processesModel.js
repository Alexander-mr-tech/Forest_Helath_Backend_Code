// src/models/processesModel.js
import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';  // Import the Sequelize instance

// Define the Processes model using Sequelize
const Processes = sequelize.define('Processes', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    field: 'id_process',  // Map to 'id_process' in the database
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: 'description',
  },
  param1: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: 'param1',
  },
  param2: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: 'param2',
  },
  param3: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: 'param3',
  },
  param4: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: 'param4',
  },
  param5: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: 'param5',
  },
  result1: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: 'result1',
  },
  result2: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: 'result2',
  },
  result3: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: 'result3',
  },
  process_owner: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: 'process_owner',
  },
  process_id: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: 'process_id', // Generated at KMAT
  },
}, {
  tableName: 'processes',  // The table name in the database
  timestamps: false,  // Disable automatic timestamps
});

export default Processes;
