import mongoose from 'mongoose';

const interviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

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

// Improve retrieval of interviews by user and date
interviewSchema.index({ user: 1, date: 1 });

const Interview = mongoose.model('Interview', interviewSchema);

export default Interview;
