import express from 'express';
import { createDevice, getDevices, getOneDevice, updateDevice, deleteDevice, heartBeat} from '../controllers/device.controllers.js'
import authMiddleware from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { deviceSchema, heartbeatSchema } from '../validators/device.validators.js';

const router = express.Router();

router.post('/create', authMiddleware, validate(deviceSchema), createDevice);
router.get('/', authMiddleware, getDevices);
router.get('/:id', authMiddleware, getOneDevice);
router.patch('/:id', authMiddleware, updateDevice);
router.delete('/:id', authMiddleware, deleteDevice);
router.post('/:id/heartbeat', authMiddleware, validate(heartbeatSchema), heartBeat);

export default router;