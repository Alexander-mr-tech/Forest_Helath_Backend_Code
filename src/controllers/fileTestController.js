// src/controllers/fileTestController.js
import FileTest from '../models/fileTestModel.js';
import path from 'path';
import multer from 'multer';

// ✅ Configure file storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === 'text_file') cb(null, 'img/Text_Files/');
    else if (file.fieldname === 'html_file') cb(null, 'img/HTML_Files/');
    else cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

// Initialize multer middleware
export const upload = multer({ storage });

// ✅ Get all file entries
export const getFiles = async (req, res) => {
  try {
    const files = await FileTest.findAll();
    res.status(200).json({ status: 'success', data: files });
  } catch (err) {
    console.error('Error fetching files:', err);
    res.status(500).json({ status: 'error', message: 'Failed to fetch files' });
  }
};

// ✅ Upload new file
export const uploadFiles = async (req, res) => {
  try {
    const textFile = req.files['text_file'] ? req.files['text_file'][0].path : null;
    const htmlFile = req.files['html_file'] ? req.files['html_file'][0].path : null;

    const newFileEntry = await FileTest.create({
      text_file: textFile,
      html_file: htmlFile,
    });

    res.status(201).json({
      status: 'success',
      message: 'Files uploaded successfully',
      data: newFileEntry,
    });
  } catch (err) {
    console.error('Error uploading files:', err);
    res.status(500).json({ status: 'error', message: 'Failed to upload files' });
  }
};
