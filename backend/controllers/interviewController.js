import mongoose from 'mongoose';
import Interview from '../models/Interview.js';
import Application from '../models/Application.js';

const allowedFields = [
  'date',
  'time',
  'type',
  'interviewer',
  'location',
  'status',
  'notes',
];

// CREATE an interview
export const createInterview = async (req, res) => {
  try {
    const {
      application,
      date,
      time,
      type,
      interviewer,
      location,
      notes,
      status,
    } = req.body;

    if (!application || !date || !time) {
      return res.status(400).json({
        success: false,
        message: 'Application, date and time are required.',
      });
    }

    if (!mongoose.Types.ObjectId.isValid(application)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid application ID.',
      });
    }

    // Confirm the application belongs to the logged-in user
    const existingApplication = await Application.findOne({
      _id: application,
      user: req.user._id,
    });

    if (!existingApplication) {
      return res.status(404).json({
        success: false,
        message: 'Application not found.',
      });
    }

    const interview = await Interview.create({
      user: req.user._id,
      application: existingApplication._id,
      company: existingApplication.company,
      position: existingApplication.position,
      date,
      time,
      type,
      interviewer,
      location,
      notes,
      status,
    });

    return res.status(201).json({
      success: true,
      message: 'Interview scheduled successfully.',
      interview,
    });
  } catch (error) {
    console.error('Create interview error:', error);

    return res.status(400).json({
      success: false,
      message: error.message || 'Unable to schedule interview.',
    });
  }
};

// GET all interviews belonging to the logged-in user
export const getInterviews = async (req, res) => {
  try {
    const interviews = await Interview.find({
      user: req.user._id,
    })
      .populate('application', 'company position status')
      .sort({ date: 1, time: 1 });

    return res.status(200).json({
      success: true,
      count: interviews.length,
      interviews,
    });
  } catch (error) {
    console.error('Get interviews error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve interviews.',
    });
  }
};

// GET one interview belonging to the logged-in user
export const getInterviewById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid interview ID.',
      });
    }

    const interview = await Interview.findOne({
      _id: id,
      user: req.user._id,
    }).populate('application', 'company position status');

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: 'Interview not found.',
      });
    }

    return res.status(200).json({
      success: true,
      interview,
    });
  } catch (error) {
    console.error('Get interview error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve interview.',
    });
  }
};

// UPDATE an interview belonging to the logged-in user
export const updateInterview = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid interview ID.',
      });
    }

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields provided for update.',
      });
    }

    const interview = await Interview.findOneAndUpdate(
      {
        _id: id,
        user: req.user._id,
      },
      { $set: updates },
      {
        new: true,
        runValidators: true,
      },
    ).populate('application', 'company position status');

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: 'Interview not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Interview updated successfully.',
      interview,
    });
  } catch (error) {
    console.error('Update interview error:', error);

    return res.status(400).json({
      success: false,
      message: error.message || 'Unable to update interview.',
    });
  }
};

// DELETE an interview belonging to the logged-in user
export const deleteInterview = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid interview ID.',
      });
    }

    const interview = await Interview.findOneAndDelete({
      _id: id,
      user: req.user._id,
    });

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: 'Interview not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Interview deleted successfully.',
    });
  } catch (error) {
    console.error('Delete interview error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to delete interview.',
    });
  }
};
