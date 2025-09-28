import express from 'express';
import { body, query } from 'express-validator';
import {
  getPayments,
  getPaymentById,
  createPayment,
  updatePaymentStatus,
  getUserPayments,
} from '../controllers/paymentController';
import { authenticate, authorize } from '../middleware/auth';

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Payment:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           description: The auto-generated id of the payment
 *         transactionId:
 *           type: string
 *           description: Unique transaction ID
 *         amount:
 *           type: number
 *           format: decimal
 *           description: Payment amount
 *         method:
 *           type: string
 *           enum: [credit_card, debit_card, paypal, bank_transfer, cash_on_delivery]
 *           description: Payment method
 *         status:
 *           type: string
 *           enum: [pending, completed, failed, refunded, cancelled]
 *           description: Payment status
 *         gatewayResponse:
 *           type: string
 *           description: Gateway response
 *         gatewayTransactionId:
 *           type: string
 *           description: Gateway transaction ID
 *         notes:
 *           type: string
 *           description: Payment notes
 *         orderId:
 *           type: integer
 *           description: Order ID
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: The date the payment was created
 */

/**
 * @swagger
 * /api/payments:
 *   get:
 *     summary: Get all payments (admin only)
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of payments per page
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending, completed, failed, refunded, cancelled]
 *         description: Filter by payment status
 *     responses:
 *       200:
 *         description: Payments retrieved successfully
 *       401:
 *         description: Not authorized
 *       403:
 *         description: Not authorized for this resource
 */
router.get('/', authenticate, authorize('admin'), [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('status').optional().isIn(['pending', 'completed', 'failed', 'refunded', 'cancelled']),
], getPayments);

/**
 * @swagger
 * /api/payments/my-payments:
 *   get:
 *     summary: Get current user's payments
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of payments per page
 *     responses:
 *       200:
 *         description: User payments retrieved successfully
 *       401:
 *         description: Not authorized
 */
router.get('/my-payments', authenticate, [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
], getUserPayments);

/**
 * @swagger
 * /api/payments/{id}:
 *   get:
 *     summary: Get payment by ID
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Payment ID
 *     responses:
 *       200:
 *         description: Payment retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/Payment'
 *       401:
 *         description: Not authorized
 *       404:
 *         description: Payment not found
 */
router.get('/:id', authenticate, getPaymentById);

/**
 * @swagger
 * /api/payments:
 *   post:
 *     summary: Create a new payment
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - orderId
 *               - amount
 *               - method
 *             properties:
 *               orderId:
 *                 type: integer
 *               amount:
 *                 type: number
 *                 format: decimal
 *               method:
 *                 type: string
 *                 enum: [credit_card, debit_card, paypal, bank_transfer, cash_on_delivery]
 *               notes:
 *                 type: string
 *     responses:
 *       201:
 *         description: Payment created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   $ref: '#/components/schemas/Payment'
 *       401:
 *         description: Not authorized
 *       400:
 *         description: Bad request
 */
router.post('/', authenticate, [
  body('orderId').isInt(),
  body('amount').isFloat({ min: 0 }),
  body('method').isIn(['credit_card', 'debit_card', 'paypal', 'bank_transfer', 'cash_on_delivery']),
  body('notes').optional().trim(),
], createPayment);

/**
 * @swagger
 * /api/payments/{id}/status:
 *   patch:
 *     summary: Update payment status
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Payment ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [pending, completed, failed, refunded, cancelled]
 *               gatewayResponse:
 *                 type: string
 *               gatewayTransactionId:
 *                 type: string
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Payment status updated successfully
 *       401:
 *         description: Not authorized
 *       403:
 *         description: Not authorized for this resource
 *       404:
 *         description: Payment not found
 */
router.patch('/:id/status', authenticate, authorize('admin'), [
  body('status').isIn(['pending', 'completed', 'failed', 'refunded', 'cancelled']),
  body('gatewayResponse').optional().trim(),
  body('gatewayTransactionId').optional().trim(),
  body('notes').optional().trim(),
], updatePaymentStatus);

export default router;
