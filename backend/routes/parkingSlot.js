import express from 'express';
import {
    createSlot,
    getAllSlots,
    getSlotById,
    updateSlot,
    deleteSlot,
} from '../controllers/parkingSlotController.js';
import { authenticateToken, authorizeRoles } from '../middleware/authMidleware.js';

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     ParkingSlot:
 *       type: object
 *       required:
 *         - slotNumber
 *       properties:
 *         slotNumber:
 *           type: string
 *           example: "A1"
 *         floor:
 *           type: string
 *           example: "1"
 *         type:
 *           type: string
 *           example: "compact"
 *         status:
 *           type: string
 *           enum: [available, occupied, reserved, maintenance]
 *           example: "available"
 *         isOccupied:
 *           type: boolean
 *           example: false
 *         reservedBy:
 *           type: integer
 *           nullable: true
 *           example: 123
 */

/**
 * @swagger
 * tags:
 *   name: ParkingSlots
 *   description: Parking slot management
 */

/**
 * @swagger
 * /api/slots:
 *   get:
 *     summary: Get all parking slots
 *     tags: [ParkingSlots]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Number of items per page
 *       - in: query
 *         name: slotNumber
 *         schema:
 *           type: string
 *         description: Filter by slot number
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [available, occupied, reserved, maintenance]
 *         description: Filter by slot status
 *     responses:
 *       200:
 *         description: List of parking slots with pagination
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalItems:
 *                   type: integer
 *                   example: 50
 *                 totalPages:
 *                   type: integer
 *                   example: 5
 *                 currentPage:
 *                   type: integer
 *                   example: 1
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/ParkingSlot'
 */
router.get('/', getAllSlots);

/**
 * @swagger
 * /api/slots:
 *   post:
 *     summary: Create a parking slot
 *     tags: [ParkingSlots]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       description: Parking slot info to create
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ParkingSlot'
 *     responses:
 *       201:
 *         description: Parking slot created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ParkingSlot'
 *       400:
 *         description: Validation error or slot number duplicate
 */
router.post('/', authenticateToken, authorizeRoles('admin'), createSlot);

/**
 * @swagger
 * /api/slots/{id}:
 *   get:
 *     summary: Get a parking slot by ID
 *     tags: [ParkingSlots]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Parking slot ID
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Parking slot details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ParkingSlot'
 *       404:
 *         description: Slot not found
 */
router.get('/:id', getSlotById);

/**
 * @swagger
 * /api/slots/{id}:
 *   put:
 *     summary: Update a parking slot by ID
 *     tags: [ParkingSlots]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Parking slot ID to update
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       description: Parking slot data to update
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ParkingSlot'
 *     responses:
 *       200:
 *         description: Parking slot updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ParkingSlot'
 *       400:
 *         description: Validation error or slot number duplicate
 *       404:
 *         description: Slot not found
 */
router.put('/:id', authenticateToken, authorizeRoles('admin'), updateSlot);

/**
 * @swagger
 * /api/slots/{id}:
 *   delete:
 *     summary: Delete a parking slot by ID
 *     tags: [ParkingSlots]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Parking slot ID to delete
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Slot deleted successfully
 *       404:
 *         description: Slot not found
 */
router.delete('/:id', authenticateToken, authorizeRoles('admin'), deleteSlot);

export default router;
