// Complaint schema for the FixFlow College Maintenance Management System.
// createdAt / updatedAt are added automatically via `timestamps: true`.
const mongoose = require('mongoose');

const CATEGORIES = ['Electrical', 'Plumbing', 'Furniture', 'Cleaning', 'Other'];
const LEVELS = ['High', 'Medium', 'Low'];
const STATUSES = ['open', 'in-progress', 'resolved'];

const complaintSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Complaint title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
    },
    description: {
      type: String,
      required: [true, 'Complaint description is required'],
      trim: true,
      minlength: [10, 'Description must be at least 10 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: CATEGORIES,
        message: `Category must be one of: ${CATEGORIES.join(', ')}`,
      },
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
      minlength: [3, 'Location must be at least 3 characters'],
    },
    impact: {
      type: String,
      required: [true, 'Impact is required'],
      enum: {
        values: LEVELS,
        message: `Impact must be one of: ${LEVELS.join(', ')}`,
      },
    },
    urgency: {
      type: String,
      required: [true, 'Urgency is required'],
      enum: {
        values: LEVELS,
        message: `Urgency must be one of: ${LEVELS.join(', ')}`,
      },
    },
    priority: {
      type: String,
      enum: {
        values: LEVELS,
        message: `Priority must be one of: ${LEVELS.join(', ')}`,
      },
    },
    status: {
      type: String,
      enum: {
        values: STATUSES,
        message: `Status must be one of: ${STATUSES.join(', ')}`,
      },
      default: 'open',
    },
    // Plain optional string for now. When an auth/User model exists this can
    // become an ObjectId reference without changing the API shape.
    reportedBy: {
      type: String,
      trim: true,
      default: 'Anonymous',
    },
    // Optional image URL/path. Real file upload is out of scope for this step.
    image: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true }
);

// Priority defaults to Urgency when the client does not send one explicitly.
complaintSchema.pre('validate', function derivePriority() {
  if (!this.priority && this.urgency) {
    this.priority = this.urgency;
  }
});

const Complaint = mongoose.model('Complaint', complaintSchema);

module.exports = Complaint;
module.exports.CATEGORIES = CATEGORIES;
module.exports.LEVELS = LEVELS;
module.exports.STATUSES = STATUSES;
