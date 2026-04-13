/**
 * ============================================
 * Worker Model
 * ============================================
 * Stores service provider/worker information
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const workerSchema = new mongoose.Schema({
  // Personal Info
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
  },
  phone: {
    type: String,
    required: [true, 'Phone is required'],
    unique: true,
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false,
  },

  // Work Info
  specializations: [{
    type: String,
    enum: ['Plumbing', 'Electrical', 'Carpentry', 'Cleaning', 'Painting', 'Appliance Repair'],
  }],
  experience: {
    type: Number,
    required: true, // years
  },
  certifications: [String],
  documents: [{
    type: String,
    url: String,
    verified: Boolean,
  }],

  // Address & Location
  address: {
    street: String,
    city: String,
    state: String,
  },
  serviceRadius: {
    type: Number,
    default: 20, // km
  },
  currentLocation: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point',
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      index: '2dsphere',
    },
  },

  // Profile
  profileImage: String,
  bio: String,
  dateOfBirth: Date,

  // Status
  isVerified: {
    type: Boolean,
    default: false,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  isOnline: {
    type: Boolean,
    default: false,
  },
  availabilityStatus: {
    type: String,
    enum: ['Available', 'Busy', 'Offline'],
    default: 'Offline',
  },

  // Performance
  totalJobs: {
    type: Number,
    default: 0,
  },
  completedJobs: {
    type: Number,
    default: 0,
  },
  cancelledJobs: {
    type: Number,
    default: 0,
  },
  averageRating: {
    type: Number,
    default: 0,
  },
  totalReviews: {
    type: Number,
    default: 0,
  },

  // Pricing
  hourlyRate: Number,
  pricePerService: [{
    service: String,
    price: Number,
  }],

  // Bank Details
  bankDetails: {
    accountHolder: String,
    accountNumber: String,
    ifscCode: String,
    upiId: String,
  },

  // Metadata
  lastActiveAt: Date,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

// Hash password before saving
workerSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
workerSchema.methods.comparePassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

workerSchema.methods.toJSON = function() {
  const worker = this.toObject();
  delete worker.password;
  return worker;
};

module.exports = mongoose.model('Worker', workerSchema);
