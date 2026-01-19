// src/models/sapFlowModel.js
import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';  // Import the Sequelize instance

const SapFlow = sequelize.define('SapFlow', {
  idSapFlow: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    field: 'idSapFlow',  // Map to 'idSapFlow' in the database
  },
  Location: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'Location',
  },
  Sensor_Address: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'Sensor_Address',
  },
  SapFlow: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'SapFlow',
  },
  Vh_Outer: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Vh_Outer',
  },
  Vh_Inner: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Vh_Inner',
  },
  Alpha_Outer: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Alpha_Outer',
  },
  Alpha_Inner: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Alpha_Inner',
  },
  Beta_Outer: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Beta_Outer',
  },
  Beta_Inner: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Beta_Inner',
  },
  Tmax_Outer: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Tmax_Outer',
  },
  Tmax_Inner: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Tmax_Inner',
  },
  Pre_Temp_Down_Outer: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Pre_Temp_Down_Outer',
  },
  Max_Temp_Down_Outer: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Max_Temp_Down_Outer',
  },
  Post_Temp_Down_Outer: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Post_Temp_Down_Outer',
  },
  Pre_Temp_Upper_Outer: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Pre_Temp_Upper_Outer',
  },
  Max_Temp_Upper_Outer: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Max_Temp_Upper_Outer',
  },
  Post_Temp_Upper_Outer: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Post_Temp_Upper_Outer',
  },
  Pre_Temp_Down_Inner: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Pre_Temp_Down_Inner',
  },
  Max_Temp_Down_Inner: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Max_Temp_Down_Inner',
  },
  Post_Temp_Down_Inner: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Post_Temp_Down_Inner',
  },
  Pre_Temp_Upper_Inner: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Pre_Temp_Upper_Inner',
  },
  Max_Temp_Upper_Inner: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Max_Temp_Upper_Inner',
  },
  Post_Temp_Upper_Inner: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Post_Temp_Upper_Inner',
  },
  SWC_Outer: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'SWC_Outer',
  },
  SWC_Inner: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'SWC_Inner',
  },
  Heat_Capacity_Outer: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Heat_Capacity_Outer',
  },
  Heat_Capacity_Inner: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Heat_Capacity_Inner',
  },
  Pulse_Energy: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Pulse_Energy',
  },
  Pulse_Duration: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'Pulse_Duration',
  },
  Time: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'Time',
  },
}, {
  tableName: 'sapflow',  // Ensure the table name matches the one in your PostgreSQL database
  timestamps: false,  // Disable automatic timestamps
});

export default SapFlow;
