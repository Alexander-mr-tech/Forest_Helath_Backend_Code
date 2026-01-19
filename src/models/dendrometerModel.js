// src/models/dendrometerModel.js
import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js'; // your initialized Sequelize instance

const Dendrometer = sequelize.define(
  'Dendrometer',
  {
    iddendrometer: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      field: 'iddendrometer',
    },
    location: {
      type: DataTypes.STRING(45),
      allowNull: true,
      field: 'location',
    },
    sensor_address: {
      type: DataTypes.STRING(45),
      allowNull: true,
      field: 'sensor_address',
    },
    measurement: {
      type: DataTypes.FLOAT,
      allowNull: true,
      field: 'measurement',
    },
  },
  {
    tableName: 'dendrometer',
    timestamps: false,
  }
);

export default Dendrometer;
