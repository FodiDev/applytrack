import mongoose from 'mongoose';
import Application from '../models/Application.js';

// Allowed fields that users can create or update
const allowedFields = [
  'company',
  'position',
  'location',
  'date',
  'type',
  'status',
  'notes',
];

// CREATE an application
export const createApplication = async (req, res) => {
  try {
    const { company, position, date, location, type, status, notes } = req.body;

    if (!company || !position || !date) {
      return res.status(400).json({
        success: false,
        message: 'Company, position and application date are required.',
      });
    }

    const application = await Application.create({
      user: req.user._id,
      company,
      position,
      date,
      location,
      type,
      status,
      notes,
    });

    return res.status(201).json({
      success: true,
      message: 'Application created successfully.',
      application,
    });
  } catch (error) {
    console.error('Create application error:', error);

    return res.status(400).json({
      success: false,
      message: error.message || 'Unable to create application.',
    });
  }
};

// GET all applications belonging to the logged-in user
export const getApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    console.error('Get applications error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve applications.',
    });
  }
};

// GET one application belonging to the logged-in user
export const getApplicationById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid application ID.',
      });
    }

    const application = await Application.findOne({
      _id: id,
      user: req.user._id,
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found.',
      });
    }

    return res.status(200).json({
      success: true,
      application,
    });
  } catch (error) {
    console.error('Get application error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve application.',
    });
  }
};

// UPDATE an application belonging to the logged-in user
export const updateApplication = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid application ID.',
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

    const application = await Application.findOneAndUpdate(
      {
        _id: id,
        user: req.user._id,
      },
      { $set: updates },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Application updated successfully.',
      application,
    });
  } catch (error) {
    console.error('Update application error:', error);

    return res.status(400).json({
      success: false,
      message: error.message || 'Unable to update application.',
    });
  }
};

// DELETE an application belonging to the logged-in user
export const deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid application ID.',
      });
    }

    const application = await Application.findOneAndDelete({
      _id: id,
      user: req.user._id,
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Application deleted successfully.',
    });
  } catch (error) {
    console.error('Delete application error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to delete application.',
    });
  }
};
