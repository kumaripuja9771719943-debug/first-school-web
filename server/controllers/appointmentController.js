import Appointment from '../models/Appointment.js';

// Create a new appointment
export const createAppointment = async (req, res) => {
  try {
    const { name, phone, email, serviceType, date, timeSlot } = req.body;

    if (!name || !phone || !serviceType || !date || !timeSlot) {
      return res.status(400).json({ error: 'All required fields must be provided' });
    }

    // Check if slot is already booked
    const existingAppointment = await Appointment.findOne({
      date: new Date(date),
      timeSlot,
      status: { $in: ['Scheduled'] }
    });

    if (existingAppointment) {
      return res.status(400).json({ error: 'This time slot is already booked' });
    }

    const appointment = new Appointment({
      name,
      phone,
      email,
      serviceType,
      date: new Date(date),
      timeSlot
    });

    await appointment.save();
    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully',
      appointment
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all appointments
export const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ date: 1, timeSlot: 1 });
    res.json({ success: true, appointments });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get appointment by ID
export const getAppointmentById = async (req, res) => {
  try {
    const { id } = req.params;
    const appointment = await Appointment.findOne({ appointmentId: id });
    
    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    res.json({ success: true, appointment });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get available time slots for a date
export const getAvailableSlots = async (req, res) => {
  try {
    const { date } = req.query;
    if (!date) {
      return res.status(400).json({ error: 'Date is required' });
    }

    const timeSlots = [
      '09:00 AM - 10:00 AM',
      '10:00 AM - 11:00 AM',
      '11:00 AM - 12:00 PM',
      '12:00 PM - 01:00 PM',
      '02:00 PM - 03:00 PM',
      '03:00 PM - 04:00 PM',
      '04:00 PM - 05:00 PM'
    ];

    const bookedAppointments = await Appointment.find({
      date: new Date(date),
      status: 'Scheduled'
    });

    const bookedSlots = bookedAppointments.map(apt => apt.timeSlot);
    const availableSlots = timeSlots.filter(slot => !bookedSlots.includes(slot));

    res.json({ success: true, availableSlots, allSlots: timeSlots });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update appointment status
export const updateAppointmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, remarks } = req.body;

    const updateData = {};
    if (status) updateData.status = status;
    if (remarks) updateData.remarks = remarks;

    const appointment = await Appointment.findOneAndUpdate(
      { appointmentId: id },
      updateData,
      { new: true }
    );

    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    res.json({
      success: true,
      message: 'Appointment status updated',
      appointment
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
