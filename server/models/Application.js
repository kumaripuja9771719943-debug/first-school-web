import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  applicationId: {
    type: String,
    required: true,
    unique: true
  },
  serviceType: {
    type: String,
    required: true,
    enum: ['Water Connection', 'Birth Certificate', 'Death Certificate', 'License', 'Property Registration', 'Other']
  },
  applicantName: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  email: {
    type: String
  },
  address: {
    type: String,
    required: true
  },
  documents: [{
    type: String
  }],
  status: {
    type: String,
    enum: ['Pending', 'Under Review', 'Approved', 'Rejected'],
    default: 'Pending'
  },
  remarks: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Auto-generate application ID before saving
applicationSchema.pre('save', async function(next) {
  if (!this.applicationId) {
    const count = await mongoose.model('Application').countDocuments();
    this.applicationId = `APP${String(count + 1).padStart(6, '0')}`;
  }
  this.updatedAt = Date.now();
  next();
});

const Application = mongoose.model('Application', applicationSchema);

export default Application;
