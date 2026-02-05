import Application from '../models/Application.js';

// Create a new application
export const createApplication = async (req, res) => {
  try {
    const {
      serviceType,
      applicantName,
      phone,
      email,
      address,
      documents
    } = req.body;

    if (!serviceType || !applicantName || !phone || !address) {
      return res.status(400).json({ error: 'All required fields must be provided' });
    }

    const application = new Application({
      serviceType,
      applicantName,
      phone,
      email,
      address,
      documents: documents || []
    });

    await application.save();
    res.status(201).json({
      success: true,
      message: 'Application submitted successfully',
      application
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all applications
export const getAllApplications = async (req, res) => {
  try {
    const applications = await Application.find().sort({ createdAt: -1 });
    res.json({ success: true, applications });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get application by ID
export const getApplicationById = async (req, res) => {
  try {
    const { id } = req.params;
    const application = await Application.findOne({ applicationId: id });
    
    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    res.json({ success: true, application });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update application status
export const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, remarks } = req.body;

    const updateData = { updatedAt: Date.now() };
    if (status) updateData.status = status;
    if (remarks) updateData.remarks = remarks;

    const application = await Application.findOneAndUpdate(
      { applicationId: id },
      updateData,
      { new: true }
    );

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    res.json({
      success: true,
      message: 'Application status updated',
      application
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
