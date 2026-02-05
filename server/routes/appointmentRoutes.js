import express from 'express';
import {
  createAppointment,
  getAllAppointments,
  getAppointmentById,
  getAvailableSlots,
  updateAppointmentStatus
} from '../controllers/appointmentController.js';

const router = express.Router();

router.post('/', createAppointment);
router.get('/', getAllAppointments);
router.get('/slots', getAvailableSlots);
router.get('/:id', getAppointmentById);
router.patch('/:id/status', updateAppointmentStatus);

export default router;
