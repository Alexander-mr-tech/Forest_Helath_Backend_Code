// src/models/healthResultsModel.js
import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';  // Import the Sequelize instance

// Define the HealthResults model using Sequelize
const HealthResults = sequelize.define('HealthResults', {
  health_results_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    field: 'id_health_results',  // Map to 'id_health_results' in the database
  },
  estimated_diameter: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
    field: 'estimated_diameter',
  },
  height: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
    field: 'height',
  },
  distance: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
    field: 'distance',
  },
  volume: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
    field: 'volume',
  },
  carbon_content: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
    field: 'carbon_content',
  },
  total_carbon_absorbed: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
    field: 'total_carbon_absorbed',
  },
  original_image: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'original_image',
  },
  mobile_image_id: {
    type: DataTypes.INTEGER,
    field: 'id_mobile_image',
    allowNull: true,
    references: {
      model: 'mobile_images', // Assuming the table name for mobile_images is 'mobile_images'
      key: 'id_mobile_image',
    },
  },
}, {
  tableName: 'health_results',  // The table name in the database
  timestamps: false,  // Disable automatic timestamps
});

export default HealthResults;
