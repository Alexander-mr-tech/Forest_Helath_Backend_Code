import Feedback from '../models/feedbackModel.js';

// Add new feedback
export const addFeedback = async (req, res) => {
  try {
    const { comment, email, android_id } = req.body;

    if (!comment || !email || !android_id) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const feedback = await Feedback.create({ comment, email, android_id });
    res.status(201).json({ message: 'Feedback submitted successfully', feedback });
  } catch (error) {
    console.error('Error submitting feedback:', error);
    res.status(500).json({ error: 'Failed to submit feedback', details: error.message });
  }
};

// Get all feedback entries
export const getAllFeedback = async (req, res) => {
  try {
    const feedbackList = await Feedback.findAll();
    res.status(200).json(feedbackList);
  } catch (error) {
    console.error('Error fetching feedback:', error);
    res.status(500).json({ error: 'Failed to fetch feedback', details: error.message });
  }
};
