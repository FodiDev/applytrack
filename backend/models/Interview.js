import mongoose from 'mongoose';

const interviewSchema = new mongoose.Schema(
  {
    // The user who owns this interview
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    // The job application associated with this interview
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Application',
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

    date: {
      type: Date,
      required: [true, 'Interview date is required'],
    },

    time: {
      type: String,
      required: [true, 'Interview time is required'],
      match: [
        /^([01]\d|2[0-3]):[0-5]\d$/,
        'Please provide a valid time in HH:MM format',
      ],
    },

    type: {
      type: String,
      enum: ['Video', 'Phone', 'In-person'],
      default: 'Video',
    },

    interviewer: {
      type: String,
      trim: true,
      default: '',
    },

    location: {
      type: String,
      trim: true,
      default: '',
    },

    status: {
      type: String,
      enum: ['Scheduled', 'Completed', 'Cancelled'],
      default: 'Scheduled',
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

// Improve queries for a user's interviews
interviewSchema.index({ user: 1, date: 1 });

// Support queries by user and application
interviewSchema.index({ user: 1, application: 1 });

const Interview = mongoose.model('Interview', interviewSchema);

export default Interview;
