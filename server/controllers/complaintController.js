import Complaint from '../models/Complaint.js';

// Create a new complaint
export const createComplaint = async (req, res) => {
  try {
    const { name, phone, issue, description } = req.body;

    if (!name || !phone || !issue || !description) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const complaint = new Complaint({
      name,
      phone,
      issue,
      description
    });

    await complaint.save();
    res.status(201).json({
      success: true,
      message: 'Complaint registered successfully',
      complaint
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all complaints
export const getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });
    res.json({ success: true, complaints });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get complaint by ID
export const getComplaintById = async (req, res) => {
  try {
    const { id } = req.params;
    const complaint = await Complaint.findOne({ complaintId: id });
    
    if (!complaint) {
      return res.status(404).json({ error: 'Complaint not found' });
    }

    res.json({ success: true, complaint });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update complaint status
export const updateComplaintStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const complaint = await Complaint.findOneAndUpdate(
      { complaintId: id },
      { status, updatedAt: Date.now() },
      { new: true }
    );

    if (!complaint) {
      return res.status(404).json({ error: 'Complaint not found' });
    }

    res.json({
      success: true,
      message: 'Complaint status updated',
      complaint
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
