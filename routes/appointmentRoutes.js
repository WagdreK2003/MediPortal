import { Router } from 'express';
import { protect, allowRoles } from '../middleware/authMiddleware.js';
import {
  createAppointment,
  listForDoctor,
  listForPatient,
  updateStatus
} from '../controllers/appointmentController.js';

const router = Router();

// Patient creates a request
router.post('/', protect, allowRoles('patient'), createAppointment);

// Patient views their appointments
router.get('/mine', protect, allowRoles('patient'), listForPatient);

// Doctor views incoming requests
router.get('/doctor', protect, allowRoles('doctor'), listForDoctor);

// Doctor accepts/rejects
router.put('/:id', protect, allowRoles('doctor'), updateStatus);

export default router;