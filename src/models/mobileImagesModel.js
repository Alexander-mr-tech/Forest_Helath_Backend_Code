// src/models/mobileImagesModel.js

import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";  // Import the Sequelize instance

const MobileImages = sequelize.define(
  "MobileImages",
  {
    mobile_image_id: {
      type: DataTypes.INTEGER,
      primaryKey: true, // Primary key
      autoIncrement: true,
      field: "id_mobile_image", // Map to 'id_mobile_image' in the database
    },
    user_id: {
      type: DataTypes.STRING, // Use string to represent user_id (if it's an ID reference)
      allowNull: false,
      field: "user_id",
    },
    image_width: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      field: "image_width",
    },
    image_height: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      field: "image_height",
    },
    far_image: {
      type: DataTypes.STRING,
      allowNull: true, // For storing image paths
      field: "far_image",
    },
    close_image: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "close_image",
    },
    latitude: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "latitude",
    },
    longitude: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "longitude",
    },
    focal_length: {
      type: DataTypes.FLOAT,
      allowNull: true,
      field: "focal_length",
    },
    sensor_height: {
      type: DataTypes.FLOAT,
      allowNull: true,
      field: "sensor_height",
    },
    sensor_width: {
      type: DataTypes.FLOAT,
      allowNull: true,
      field: "sensor_width",
    },
    upper_angle: {
      type: DataTypes.FLOAT,
      allowNull: true,
      field: "upper_angle",
    },
    lower_angle: {
      type: DataTypes.FLOAT,
      allowNull: true,
      field: "lower_angle",
    },
    sift_image: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "sift_image",
    },
    pixels_at_bh: {
      type: DataTypes.FLOAT,
      allowNull: true,
      field: "pixels_at_bh",
    },
    session_name: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "session_name",
    },
    android_id: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "android_id",
    },
    moved_distance: {
      type: DataTypes.FLOAT,
      allowNull: true,
      field: "moved_distance",
    },
    original_image: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "original_image",
    },
    actual_diameter: {
      type: DataTypes.FLOAT,
      allowNull: true,
      field: "actual_diameter",
    },
    process_id: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "process_id",
    },
    canopy: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "canopy",
      defaultValue: 'img/cropped/no-image.png',
    },
    trunk: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "trunk",
    },
    date_time: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "date_time",
    },
    far_canopy: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "far_canopy",
    },
    far_trunk: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "far_trunk",
    },
    close_canopy: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "close_canopy",
    },
    close_trunk: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "close_trunk",
    },
  },
  {
    tableName: "mobile_images", // Table name
    timestamps: false, // Disable automatic timestamps
  }
);

export default MobileImages;
