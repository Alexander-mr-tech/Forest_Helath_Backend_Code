import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import nodemailer from 'nodemailer';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import fs from "fs";
import path from "path";
import { Op } from 'sequelize'; // ✅ ADDED MISSING IMPORT
// Combined imports for cleaner code
import User, { createUser, findUserByEmail, deleteUserById, findUserById } from '../models/userModel.js';
import { success, error } from '../utils/response.js';

dotenv.config();

// SignIn User
export const signin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const user = await findUserByEmail(email);
    if (!user) {
      return error(res, 'User not found', 404);
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return error(res, 'Invalid credentials', 401);
    }

    const token = jwt.sign(
      { id: user.user_id, email: user.email, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    return success(
      res,
      'Login successful',
      {
        user: { 
          id: user.user_id, 
          username: user.username, 
          email: user.email,
          android_id: user.android_id,
          organization: user.organization, // ✅ ADD THIS LINE
        },
        token,
      },
      200
    );
  } catch (err) {
    console.error('Signin Error:', err);
    return error(res, 'Internal Server Error', 500, err.message);
  }
};

// SignUp User
export const signup = async (req, res) => {
  try {
    // 1. Extract role
    const { username, email, password, android_id, role } = req.body;

    if (!password || !username || !email || !android_id || !role) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // 2. ✅ PASS ROLE TO CREATEUSER
    const user = await createUser(username, email, password, android_id, role);

    const token = jwt.sign(
      { id: user.user_id, email: user.email, username: user.username, role: user.role }, // Added role to token too
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    return res.status(201).json({
      user: {
        id: user.user_id,
        username: user.username,
        email: user.email,
        android_id: user.android_id,
        role: user.role, // ✅ Send role back to client
      },
      token,
    });

  } catch (err) {
    console.error('Signup Error:', err);
    return res.status(500).json({ error: 'Internal Server Error', details: err.message });
  }
};

// DELETE User
export const deleteUser = async (req, res) => {
  try {
    const { userId } = req.params; 
    await deleteUserById(userId); 
    return success(res, 'User deleted successfully', {}, 200); 

  } catch (err) {
    console.error('Error deleting user:', err);
    if (err.message === 'User not found') {
        return error(res, 'User not found', 404);
    }
    return error(res, 'Internal Server Error', 500, err.message);
  }
};

// GET User
export const getUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await findUserById(userId);

    if (!user) {
      return error(res, 'User not found', 404);
    }

    return success(res, 'User fetched successfully', { user }, 200);

  } catch (err) {
    console.error('Error fetching user:', err);
    return error(res, 'Internal Server Error', 500, err.message);
  }
};

// Get all users
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: ['user_id', 'username', 'email', 'role', 'organization', 'profile_image_url'] // Only fetch fields needed for the list
    });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
};
// --- FORGOT PASSWORD ---
export const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ where: { email } });
    
    if (!user) {
      return res.status(404).json({ error: 'User with this email does not exist' });
    }

    // Generate token
    const token = crypto.randomBytes(20).toString('hex');
    
    // Set expiration (1 hour)
    user.reset_password_token = token;
    user.reset_password_expires = Date.now() + 3600000; 

    await user.save();

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, 
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Password Reset Request',
      text: `You are receiving this because you (or someone else) have requested the reset of the password for your account.\n\n` +
        `Please use the following code to reset your password:\n\n` +
        `${token}\n\n` +
        `If you did not request this, please ignore this email.\n`,
    };

    await transporter.sendMail(mailOptions);

    // ✅ SUCCESS LOG
    console.log(`✅ Email sent successfully to ${email}`); 
    console.log(`🔑 Token generated: ${token}`); // Optional: Log token for testing

    return res.status(200).json({ message: 'Reset link sent to your email.' });

  } catch (err) {
    console.error('Forgot Password Error:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

// --- RESET PASSWORD ---
export const resetPassword = async (req, res) => {
    const { token, newPassword } = req.body;

    try {
        // Find user where token matches AND expiration time is "Greater Than" ([Op.gt]) now
        const user = await User.findOne({
            where: {
                reset_password_token: token,
                reset_password_expires: { [Op.gt]: Date.now() } // ✅ USES Op HERE
            }
        });

        if (!user) {
            return res.status(400).json({ error: 'Password reset token is invalid or has expired.' });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10); 
        
        user.password = hashedPassword;
        user.reset_password_token = null; 
        user.reset_password_expires = null;

        await user.save();
        console.log(`✅ Password has been changed successfully`); 

        return res.status(200).json({ message: 'Password has been changed successfully.' });

    } catch (err) {
        console.error('Reset Password Error:', err);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
};

// --- CHANGE PASSWORD (Logged In User) ---
export const changePassword = async (req, res) => {
  const { userId, oldPassword, newPassword } = req.body;

  try {
    // 1. Find the user
    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // 2. Verify Old Password
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Incorrect old password' });
    }

    // 3. Hash New Password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // 4. Update and Save
    user.password = hashedPassword;
    await user.save();

    return res.status(200).json({ message: 'Password changed successfully' });

  } catch (err) {
    console.error('Change Password Error:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};


// --- UPDATE PROFILE (Name, Email, Organization) ---
export const updateProfile = async (req, res) => {
  const { userId, username, email, organization } = req.body;

  try {
    const user = await User.findByPk(userId);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Update fields if they are provided
    if (username) user.username = username;
    if (email) user.email = email;
    if (organization) user.organization = organization;

    await user.save();

    // Return the updated user object so frontend can update immediately
    return res.status(200).json({
      message: 'Profile updated successfully',
      user: {
        id: user.user_id,
        username: user.username,
        email: user.email,
        organization: user.organization,
        android_id: user.android_id,
      }
    });

  } catch (err) {
    console.error('Update Profile Error:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

// --- UPLOAD PROFILE IMAGE ---
export const updateProfileImage = async (req, res) => {
  try {
    const userId = req.user.id; // ✅ token se user id

    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    // ✅ delete old image if exists
    if (user.profile_image) {
      const dir = process.env.PROFILE_IMAGES_DIR || "profile_images";
      const oldPath = path.join(process.cwd(), dir, user.profile_image);
      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }

    // ✅ save new filename
    user.profile_image = req.file.filename;
    await user.save();

    const imageUrl = `${req.protocol}://${req.get("host")}/profile_images/${req.file.filename}`;

    return res.status(200).json({
      message: "Image uploaded successfully",
      imageUrl,
    });
  } catch (err) {
    console.error("Upload Error:", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

export const removeProfileImage = async (req, res) => {
  try {
    const userId = req.user.id; // ✅ token se

    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    if (user.profile_image) {
      const dir = process.env.PROFILE_IMAGES_DIR || "profile_images";
      const filePath = path.join(process.cwd(), dir, user.profile_image);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    user.profile_image = null;
    await user.save();

    return res.status(200).json({ message: "Profile image removed successfully" });
  } catch (err) {
    console.error("Remove Image Error:", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};




