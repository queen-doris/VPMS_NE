import express from 'express';
import { authenticateToken } from '../middleware/authMidleware.js';
import { initiatePayment, verifyPayment } from '../controllers/paymentController.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Payments
 *   description: Payment management
 */

/**
 * @swagger
 * /api/payments/initiate:
 *   post:
 *     summary: Initiate a payment for a reservation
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
 *               - reservationId
 *               - paymentMethod
 *               - amount
 *             properties:
 *               reservationId:
 *                 type: string
 *                 example: "123e4567-e89b-12d3-a456-426614174000"
 *               paymentMethod:
 *                 type: string
 *                 enum: [card, mobile_money, cash]
 *                 example: "mobile_money"
 *               amount:
 *                 type: number
 *                 example: 2500
 *                 description: Total amount to be paid
 *     responses:
 *       200:
 *         description: Payment processed
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Payment initiated successfully
 *       400:
 *         description: Bad request or already paid
 *       404:
 *         description: Reservation not found
 *       500:
 *         description: Server error
 */
router.post('/initiate', authenticateToken, initiatePayment);

/**
 * @swagger
 * /api/payments/verify:
 *   post:
 *     summary: Verify a payment by transaction ID
 *     tags: [Payments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - transactionId
 *             properties:
 *               transactionId:
 *                 type: string
 *                 example: "TXN1234567890"
 *     responses:
 *       200:
 *         description: Payment found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 payment:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     reservationId:
 *                       type: string
 *                     amount:
 *                       type: number
 *                     status:
 *                       type: string
 *                       example: "completed"
 *       404:
 *         description: Payment not found
 *       500:
 *         description: Server error
 */
router.post('/verify', verifyPayment);

export default router;
