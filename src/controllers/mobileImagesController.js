// src/controllers/mobileImagesController.js

import MobileImages from "../models/mobileImagesModel.js";

// Controller to get all MobileImages
export const getMobileImages = async (req, res) => {
  try {
    const images = await MobileImages.findAll();
    res.status(200).json(images);
  } catch (error) {
    console.error("Error fetching mobile images:", error);
    res.status(500).json({ error: "Failed to fetch mobile images" });
  }
};

// Controller to add a new MobileImage
export const addMobileImage = async (req, res) => {
  try {
    const { user_id, far_image, close_image, latitude, longitude, focal_length, sensor_height, sensor_width } = req.body;
    
    const newImage = await MobileImages.create({
      user_id,
      far_image,
      close_image,
      latitude,
      longitude,
      focal_length,
      sensor_height,
      sensor_width,
    });

    res.status(201).json({ message: "Mobile Image added successfully", newImage });
  } catch (error) {
    console.error("Error adding mobile image:", error);
    res.status(500).json({ error: "Failed to add mobile image" });
  }
};
