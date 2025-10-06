const express = require('express');
const router = express.Router();
const { confirmPayment, getAllBillings, createPaymentIntent, createPaymentMethod, createEWalletPaymentSource } = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

router.post('/create-payment-intent', createPaymentIntent);
router.post('/create-payment-method', protect, createPaymentMethod);
router.post('/create-ewallet-payment-source', createEWalletPaymentSource);
router.post('/confirm', confirmPayment);
router.get('/my-billings', protect, getAllBillings);

module.exports = router;