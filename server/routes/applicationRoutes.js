import express from 'express';
import {
  createApplication,
  getAllApplications,
  getApplicationById,
  updateApplicationStatus
} from '../controllers/applicationController.js';

const router = express.Router();

router.post('/', createApplication);
router.get('/', getAllApplications);
router.get('/:id', getApplicationById);
router.patch('/:id/status', updateApplicationStatus);

export default router;
