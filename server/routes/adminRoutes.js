import express from 'express';
import {
  adminLogin,
  getDashboardStats,
  createAdmin
} from '../controllers/adminController.js';

const router = express.Router();

router.post('/login', adminLogin);
router.get('/dashboard/stats', getDashboardStats);
router.post('/create', createAdmin);

export default router;
