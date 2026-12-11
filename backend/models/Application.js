import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },

    position: {
      type: String,
      required: [true, 'Job position is required'],
      trim: true,
    },

    location: {
      type: String,
      trim: true,
      default: 'Not specified',
    },

    date: {
      type: Date,
      required: [true, 'Application date is required'],
    },

    type: {
      type: String,
      enum: [
        'Full-time',
        'Part-time',
        'Contract',
        'Internship',
        'Graduate',
        'Freelance',
      ],
      default: 'Full-time',
    },

    status: {
      type: String,
      enum: ['Applied', 'Interview', 'Assessment', 'Rejected', 'Offered'],
      default: 'Applied',
    },

    notes: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: true,
  },
);

// Index for efficient retrieval of a user's applications
applicationSchema.index({ user: 1, createdAt: -1 });

const Application = mongoose.model('Application', applicationSchema);

export default Application;
