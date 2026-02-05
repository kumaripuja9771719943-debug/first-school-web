import express from 'express';
import {
  createPayment,
  getAllPayments,
  getPaymentById,
  getPaymentByConsumerId
} from '../controllers/paymentController.js';

const router = express.Router();

router.post('/', createPayment);
router.get('/', getAllPayments);
router.get('/:id', getPaymentById);
router.get('/consumer/:consumerId', getPaymentByConsumerId);

export default router;
