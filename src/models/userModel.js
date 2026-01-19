// src/models/userModel.js
import { DataTypes } from "sequelize";
import sequelize from "../config/db.js"; // Import the Sequelize instance
import bcrypt from "bcryptjs";

// Define the User model using Sequelize
const User = sequelize.define(
  "User",
  {
    user_id: {
      type: DataTypes.INTEGER,
      primaryKey: true, // Make 'user_id' the primary key
      autoIncrement: true,
      field: "id_user", // Map to 'id_user' in the database
    },
    profile_image: {
      type: DataTypes.STRING,
      allowNull: true, // Optional, user might not have an image yet
      field: "profile_image_url", // Maps to 'profile_image' column in DB
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false, // Username is required
      unique: true, // Ensure 'username' is unique
      field: "username", // Map to 'username' field in the database
    },
    email: {
      // Add the email field if it's required
      type: DataTypes.STRING,
      allowNull: false, // Ensure email cannot be null
      unique: true, // Ensure email is unique
      field: "email",
    },
    password: {
      type: DataTypes.STRING,
      allowNull: true, // Password is optional
      field: "password",
    },
    // --- NEW ROLE FIELD ---
    role: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "Forester", // Changed default to a valid role
      field: "role",
      validate: {
        // 🔒 RESTRICTED TO ONLY ADMIN OR FORESTER
        isIn: [['Admin', 'Forester']],
      }
    },
    field_of_interest: {
      type: DataTypes.STRING,
      allowNull: true, // Field of interest is optional
      field: "field_of_interest",
    },
    organization: {
      type: DataTypes.STRING,
      allowNull: true, // Organization is optional
      field: "organization",
    },
    focal_length: {
      type: DataTypes.FLOAT,
      allowNull: true, // Focal length is optional
      field: "focal_length",
    },
    sensor_height: {
      type: DataTypes.FLOAT,
      allowNull: true, // Sensor height is optional
      field: "sensor_height",
    },
    sensor_width: {
      type: DataTypes.FLOAT,
      allowNull: true, // Sensor width is optional
      field: "sensor_width",
    },
    horizontal_view_angle: {
      type: DataTypes.FLOAT,
      defaultValue: 0, // Default value for horizontal_view_angle
      field: "horizontal_view_angle",
    },
    vertical_view_angle: {
      type: DataTypes.FLOAT,
      defaultValue: 0, // Default value for vertical_view_angle
      field: "vertical_view_angle",
    },
    android_id: {
      type: DataTypes.STRING,
      allowNull: false, // 'android_id' cannot be null
      unique: true, // Ensure 'android_id' is unique
      field: "android_id",
    },
    position: {
      type: DataTypes.STRING,
      allowNull: true, // 'position' is optional
      field: "position",
    },
    // --- ADDED THESE TWO FIELDS ---
    reset_password_token: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "reset_password_token",
    },
    reset_password_expires: {
      type: DataTypes.BIGINT, // Using BIGINT for timestamps (Date.now())
      allowNull: true,
      field: "reset_password_expires",
    },
    // -----------------------------
  },
  {
    tableName: "users", // The table name in the database
    timestamps: false, // Disable automatic timestamps
  }
);

// Create a new user in the database
export const createUser = async (
  username,
  email,
  password,
  android_id,
  role = "Forester" // Default to Viewer if not sent
) => {
  const hashedPassword = await bcrypt.hash(password, 10); // Hash the password
  const user = await User.create({
    username,
    email, // Add email here
    password: hashedPassword,
    android_id,
    role,
  });
  return user;
};

// Find a user by email
export const findUserByEmail = async (email) => {
  const user = await User.findOne({ where: { email } });
  return user;
};

// Find user by ID (Using Sequelize)
export const findUserById = async (userId) => {
  // findByPk looks for the primary key (which you defined as 'user_id' mapping to 'id_user')
  const user = await User.findByPk(userId, {
    // Optional: Exclude the password from the result for security
    attributes: { exclude: ['password'] }
  });
  return user;
};

// Find a user by android_id
export const findUserByAndroidId = async (android_id) => {
  const user = await User.findOne({ where: { android_id } });
  return user;
};

// Delete user by id
export const deleteUserById = async (userId) => {
  try {
    // User.destroy is the Sequelize way to delete
    const deletedCount = await User.destroy({
      where: {
        user_id: userId // Sequelize automatically maps this to 'id_user' based on your model definition
      }
    });

    // destroy returns the number of rows deleted
    if (deletedCount === 0) {
      throw new Error('User not found');
    }

    return deletedCount;
  } catch (error) {
    console.error('Error deleting user:', error);
    throw error;
  }
};

export default User;
