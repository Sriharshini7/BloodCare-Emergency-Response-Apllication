import jwt from 'jsonwebtoken';
import db from '../config/database.js';

const JWT_SECRET = process.env.JWT_SECRET || 'lifeflow-secret-key-2026';

export const generateToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role,
      name: user.name
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
};

export const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Authentication required. No token provided.' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    
    const user = db.getUserById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: 'User account not found.' });
    }

    if (user.status === 'INACTIVE') {
      return res.status(403).json({ message: 'Account is deactivated. Please contact an administrator.' });
    }

    // Attach sanitized user to request
    req.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      bloodGroup: user.bloodGroup,
      phone: user.phone,
      address: user.address,
      age: user.age,
      gender: user.gender,
      weight: user.weight,
      healthEligibility: user.healthEligibility,
      lastDonationDate: user.lastDonationDate,
      medicalHistory: user.medicalHistory,
      emergencyContact: user.emergencyContact
    };

    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired authentication token.' });
  }
};

export const requireRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required.' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied. Requires one of the following roles: [${allowedRoles.join(', ')}]`
      });
    }

    next();
  };
};
