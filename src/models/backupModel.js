import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';  // Import the Sequelize instance

// Define the Backup model using Sequelize
const Backup = sequelize.define('Backup', {
  backup_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    field: 'id_backup',  // Map to 'id_backup' in the database
  },
  android_id: {
    type: DataTypes.STRING,
    allowNull: true,  // 'android_id' is optional
    field: 'android_id',
  },
  mobile_image_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    field: 'id_mobile_image',
  },
  reference_object_circumference: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'reference_object_circumference',
  },
  original_image: {
    type: DataTypes.STRING,  // Image URLs or paths are typically stored as strings
    allowNull: true,
    field: 'original_image',
  },
  canopy: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'canopy',
  },
  trunk: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'trunk',
  },
  far_image: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'far_image',
  },
  distance: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'distance',
  },
  close_image: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'close_image',
  },
  latitude: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'latitude',
  },
  longitude: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'longitude',
  },
  date_time: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'date_time',
  },
  height: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'height',
  },
  biomass: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'biomass',
  },
  carbon_content: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'carbon_content',
  },
  total_carbon_absorbed: {
    type: DataTypes.FLOAT,
    allowNull: true,
    field: 'total_carbon_absorbed',
  },
  health_results_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    field: 'health_results_id',
  },
}, {
  tableName: 'backup',  // The table name in the database
  timestamps: false,  // Disable automatic timestamps
});

export default Backup;
