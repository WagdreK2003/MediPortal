import { Router } from 'express';
import { protect, allowRoles } from '../middleware/authMiddleware.js';
import {
  listDoctors,
  me,
  setAvailability,
  adminListUsers,
  adminSetBlocked
} from '../controllers/userController.js';

const router = Router();

// Patients/Doctors/Admin can fetch doctors list (patients mainly use this)
router.get('/doctors', protect, allowRoles('patient', 'doctor', 'admin'), listDoctors);

// Profile
router.get('/me', protect, me);

// Doctor availability
router.put('/me/availability', protect, allowRoles('doctor'), setAvailability);

// Admin
router.get('/admin/users', protect, allowRoles('admin'), adminListUsers);
router.patch('/admin/user/:id/block', protect, allowRoles('admin'), adminSetBlocked);

export default router;