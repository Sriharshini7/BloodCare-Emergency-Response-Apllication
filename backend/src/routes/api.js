import express from 'express';
import {
  register,
  login,
  quickLogin,
  getMe,
  updateProfile
} from '../controllers/authController.js';
import { getPublicStats, getAnalytics } from '../controllers/statsController.js';
import {
  getAllInventory,
  getInventoryById,
  createInventory,
  updateInventory,
  deleteInventory
} from '../controllers/inventoryController.js';
import {
  createRequest,
  getAllRequests,
  getMyRequests,
  getRequestById,
  updateRequestStatus
} from '../controllers/requestController.js';
import {
  getDonorDashboard,
  getDonationHistory,
  recordDonation
} from '../controllers/donorController.js';
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
} from '../controllers/userController.js';
import {
  getCamps,
  createCamp,
  updateCamp,
  deleteCamp
} from '../controllers/campController.js';
import { getAuditLogs } from '../controllers/auditController.js';
import { verifyToken, requireRoles } from '../middleware/auth.js';

const router = express.Router();

// --- Auth Routes ---
router.post('/auth/register', register);
router.post('/auth/login', login);
router.post('/auth/quick-login', quickLogin);
router.get('/auth/me', verifyToken, getMe);
router.put('/auth/profile', verifyToken, updateProfile);

// --- Public Stats & Analytics ---
router.get('/stats/public', getPublicStats);
router.get('/stats/analytics', verifyToken, requireRoles('ADMIN', 'STAFF'), getAnalytics);

// --- Inventory Management (Staff & Admin) ---
router.get('/inventory', verifyToken, requireRoles('ADMIN', 'STAFF'), getAllInventory);
router.get('/inventory/:id', verifyToken, requireRoles('ADMIN', 'STAFF'), getInventoryById);
router.post('/inventory', verifyToken, requireRoles('ADMIN', 'STAFF'), createInventory);
router.put('/inventory/:id', verifyToken, requireRoles('ADMIN', 'STAFF'), updateInventory);
router.delete('/inventory/:id', verifyToken, requireRoles('ADMIN', 'STAFF'), deleteInventory);

// --- Blood Requests ---
router.post('/requests', verifyToken, createRequest);
router.get('/requests/my-requests', verifyToken, getMyRequests);
router.get('/requests', verifyToken, requireRoles('ADMIN', 'STAFF'), getAllRequests);
router.get('/requests/:id', verifyToken, getRequestById);
router.put('/requests/:id/status', verifyToken, requireRoles('ADMIN', 'STAFF'), updateRequestStatus);

// --- Donor Management ---
router.get('/donors/dashboard', verifyToken, getDonorDashboard);
router.get('/donors/history', verifyToken, getDonationHistory);
router.post('/donors/record', verifyToken, requireRoles('ADMIN', 'STAFF'), recordDonation);

// --- Admin User Management (Full CRUD) ---
router.get('/users', verifyToken, requireRoles('ADMIN'), getUsers);
router.get('/users/:id', verifyToken, requireRoles('ADMIN'), getUserById);
router.post('/users', verifyToken, requireRoles('ADMIN'), createUser);
router.put('/users/:id', verifyToken, requireRoles('ADMIN'), updateUser);
router.delete('/users/:id', verifyToken, requireRoles('ADMIN'), deleteUser);

// --- Donation Camps & Drives ---
router.get('/camps', getCamps);
router.post('/camps', verifyToken, requireRoles('ADMIN', 'STAFF'), createCamp);
router.put('/camps/:id', verifyToken, requireRoles('ADMIN', 'STAFF'), updateCamp);
router.delete('/camps/:id', verifyToken, requireRoles('ADMIN', 'STAFF'), deleteCamp);

// --- Audit Logs (Admin) ---
router.get('/audit-logs', verifyToken, requireRoles('ADMIN'), getAuditLogs);

export default router;
