import bcrypt from 'bcryptjs';
import db from '../config/database.js';
import { generateToken } from '../middleware/auth.js';

export const register = (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role = 'DONOR',
      bloodGroup,
      phone,
      address,
      age,
      gender,
      weight,
      healthEligibility,
      medicalHistory,
      emergencyContact,
      lastDonationDate
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }

    const existing = db.getUserByEmail(email);
    if (existing) {
      return res.status(400).json({ message: 'A user with this email address already exists.' });
    }

    // Role validation
    const validRoles = ['ADMIN', 'STAFF', 'DONOR', 'PATIENT'];
    const assignedRole = validRoles.includes(role.toUpperCase()) ? role.toUpperCase() : 'DONOR';

    const passwordHash = bcrypt.hashSync(password, 10);

    const newUser = db.createUser({
      name,
      email: email.toLowerCase().trim(),
      passwordHash,
      role: assignedRole,
      bloodGroup: bloodGroup || 'O+',
      phone: phone || '',
      address: address || '',
      age: age ? Number(age) : null,
      gender: gender || 'Other',
      weight: weight ? Number(weight) : null,
      healthEligibility: healthEligibility || {
        eligible: true,
        notes: 'Standard registered donor'
      },
      medicalHistory: medicalHistory || '',
      emergencyContact: emergencyContact || '',
      lastDonationDate: lastDonationDate || null,
      totalDonations: 0
    });

    db.addAuditLog({
      userId: newUser.id,
      userName: newUser.name,
      role: newUser.role,
      action: 'USER_REGISTER',
      details: `New ${newUser.role} account registered: ${newUser.name} (${newUser.email})`
    });

    const token = generateToken(newUser);
    const { passwordHash: _, ...sanitizedUser } = newUser;

    return res.status(201).json({
      message: 'Account registered successfully!',
      token,
      user: sanitizedUser
    });
  } catch (err) {
    console.error('Registration error:', err);
    return res.status(500).json({ message: 'Internal server error during registration.' });
  }
};

export const login = (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = db.getUserByEmail(email.trim());
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    if (user.status === 'INACTIVE') {
      return res.status(403).json({ message: 'This account has been deactivated. Please contact an administrator.' });
    }

    const isValid = bcrypt.compareSync(password, user.passwordHash);
    if (!isValid) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    db.addAuditLog({
      userId: user.id,
      userName: user.name,
      role: user.role,
      action: 'USER_LOGIN',
      details: `${user.role} logged in: ${user.name}`
    });

    const token = generateToken(user);
    const { passwordHash: _, ...sanitizedUser } = user;

    return res.status(200).json({
      message: 'Login successful!',
      token,
      user: sanitizedUser
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ message: 'Internal server error during login.' });
  }
};

export const quickLogin = (req, res) => {
  try {
    const { role } = req.body;
    const targetRole = (role || 'ADMIN').toUpperCase();

    const users = db.getUsers().filter(u => u.role === targetRole && u.status === 'ACTIVE');
    if (!users.length) {
      return res.status(404).json({ message: `No active demo user found for role ${targetRole}.` });
    }

    const user = users[0];
    const token = generateToken(user);
    const { passwordHash: _, ...sanitizedUser } = user;

    db.addAuditLog({
      userId: user.id,
      userName: user.name,
      role: user.role,
      action: 'QUICK_DEMO_LOGIN',
      details: `Demo session switched to ${user.role}: ${user.name}`
    });

    return res.status(200).json({
      message: `Switched to ${user.role} (${user.name}) successfully!`,
      token,
      user: sanitizedUser
    });
  } catch (err) {
    console.error('Quick login error:', err);
    return res.status(500).json({ message: 'Quick login failed.' });
  }
};

export const getMe = (req, res) => {
  try {
    const user = db.getUserById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const { passwordHash: _, ...sanitizedUser } = user;

    // Calculate donor eligibility cooldown (56 days = standard interval)
    let donorStats = null;
    if (user.role === 'DONOR') {
      const donations = db.getDonations().filter(d => d.donorId === user.id);
      let daysUntilEligible = 0;
      let isEligible = true;

      if (user.lastDonationDate) {
        const lastDate = new Date(user.lastDonationDate);
        const daysSinceLast = Math.floor((new Date() - lastDate) / (1000 * 60 * 60 * 24));
        const cooldownPeriod = 56; // 8 weeks standard
        if (daysSinceLast < cooldownPeriod) {
          isEligible = false;
          daysUntilEligible = cooldownPeriod - daysSinceLast;
        }
      }

      donorStats = {
        totalDonations: donations.length,
        isEligible,
        daysUntilEligible,
        lastDonationDate: user.lastDonationDate,
        rewardBadge: donations.length >= 10 ? 'Gold LifeSaver' : donations.length >= 5 ? 'Silver Guardian' : 'Bronze Hero'
      };
    }

    // Calculate patient stats
    let patientStats = null;
    if (user.role === 'PATIENT') {
      const requests = db.getRequests().filter(r => r.patientId === user.id);
      patientStats = {
        totalRequests: requests.length,
        pendingRequests: requests.filter(r => r.status === 'PENDING').length,
        fulfilledRequests: requests.filter(r => r.status === 'FULFILLED').length
      };
    }

    return res.status(200).json({
      user: sanitizedUser,
      donorStats,
      patientStats
    });
  } catch (err) {
    console.error('Get profile error:', err);
    return res.status(500).json({ message: 'Failed to retrieve user profile.' });
  }
};

export const updateProfile = (req, res) => {
  try {
    const {
      name,
      phone,
      address,
      bloodGroup,
      age,
      gender,
      weight,
      medicalHistory,
      emergencyContact,
      healthEligibility
    } = req.body;

    const updates = {};
    if (name) updates.name = name;
    if (phone !== undefined) updates.phone = phone;
    if (address !== undefined) updates.address = address;
    if (bloodGroup) updates.bloodGroup = bloodGroup;
    if (age) updates.age = Number(age);
    if (gender) updates.gender = gender;
    if (weight) updates.weight = Number(weight);
    if (medicalHistory !== undefined) updates.medicalHistory = medicalHistory;
    if (emergencyContact !== undefined) updates.emergencyContact = emergencyContact;
    if (healthEligibility !== undefined) updates.healthEligibility = healthEligibility;

    const updated = db.updateUser(req.user.id, updates);
    const { passwordHash: _, ...sanitizedUser } = updated;

    db.addAuditLog({
      userId: updated.id,
      userName: updated.name,
      role: updated.role,
      action: 'PROFILE_UPDATE',
      details: `${updated.name} updated their profile details.`
    });

    return res.status(200).json({
      message: 'Profile updated successfully!',
      user: sanitizedUser
    });
  } catch (err) {
    console.error('Update profile error:', err);
    return res.status(500).json({ message: 'Failed to update profile.' });
  }
};
