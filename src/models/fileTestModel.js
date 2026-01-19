// src/models/fileTestModel.js
import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

// Define the FileTest model (maps to node_images)
const FileTest = sequelize.define(
  'FileTest',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true, // assuming you want an auto id
      field: 'id',
    },
    text_file: {
      type: DataTypes.STRING, // file paths stored as string URLs
      allowNull: true,
      field: 'text_file',
    },
    html_file: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'html_file',
    },
  },
  {
    tableName: 'node_images',
    timestamps: false, // Disable createdAt, updatedAt
  }
);

export default FileTest;
