import bcrypt from 'bcryptjs';
import db from '../config/database.js';

export const getUsers = (req, res) => {
  try {
    const { role, status, bloodGroup, search } = req.query;
    let users = db.getUsers();

    if (role) {
      users = users.filter(u => u.role === role.toUpperCase());
    }

    if (status) {
      users = users.filter(u => u.status === status.toUpperCase());
    }

    if (bloodGroup) {
      users = users.filter(u => u.bloodGroup === bloodGroup.toUpperCase());
    }

    if (search) {
      const q = search.toLowerCase();
      users = users.filter(u =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.phone && u.phone.toLowerCase().includes(q)) ||
        (u.bloodGroup && u.bloodGroup.toLowerCase().includes(q))
      );
    }

    const sanitizedUsers = users.map(u => {
      const { passwordHash: _, ...rest } = u;
      return rest;
    });

    return res.status(200).json(sanitizedUsers);
  } catch (err) {
    console.error('Get users error:', err);
    return res.status(500).json({ message: 'Failed to retrieve users.' });
  }
};

export const getUserById = (req, res) => {
  try {
    const user = db.getUserById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const { passwordHash: _, ...sanitizedUser } = user;
    return res.status(200).json(sanitizedUser);
  } catch (err) {
    console.error('Get user by id error:', err);
    return res.status(500).json({ message: 'Failed to retrieve user.' });
  }
};

export const createUser = (req, res) => {
  try {
    const {
      name,
      email,
      password = 'User@123',
      role = 'DONOR',
      bloodGroup = 'O+',
      phone = '',
      address = '',
      age,
      gender = 'Other',
      weight,
      status = 'ACTIVE',
      medicalHistory = '',
      emergencyContact = '',
      healthEligibility
    } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required.' });
    }

    const existing = db.getUserByEmail(email);
    if (existing) {
      return res.status(400).json({ message: 'A user with this email already exists.' });
    }

    const passwordHash = bcrypt.hashSync(password, 10);

    const newUser = db.createUser({
      name,
      email: email.toLowerCase().trim(),
      passwordHash,
      role: role.toUpperCase(),
      bloodGroup,
      phone,
      address,
      age: age ? Number(age) : null,
      gender,
      weight: weight ? Number(weight) : null,
      status: status.toUpperCase(),
      medicalHistory,
      emergencyContact,
      healthEligibility: healthEligibility || { eligible: true, notes: 'Created by Admin' },
      totalDonations: 0
    });

    db.addAuditLog({
      userId: req.user.id,
      userName: req.user.name,
      role: req.user.role,
      action: 'ADMIN_USER_CREATE',
      details: `Admin created user: ${newUser.name} (${newUser.email}) with role ${newUser.role}`
    });

    const { passwordHash: _, ...sanitizedUser } = newUser;
    return res.status(201).json({
      message: 'User created successfully!',
      user: sanitizedUser
    });
  } catch (err) {
    console.error('Create user error:', err);
    return res.status(500).json({ message: 'Failed to create user.' });
  }
};

export const updateUser = (req, res) => {
  try {
    const { id } = req.params;
    const existing = db.getUserById(id);
    if (!existing) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const {
      name,
      email,
      password,
      role,
      bloodGroup,
      phone,
      address,
      age,
      gender,
      weight,
      status,
      medicalHistory,
      emergencyContact,
      healthEligibility
    } = req.body;

    if (email && email.toLowerCase() !== existing.email.toLowerCase()) {
      const emailTaken = db.getUserByEmail(email);
      if (emailTaken) {
        return res.status(400).json({ message: 'Email is already in use by another user.' });
      }
    }

    const updates = {};
    if (name) updates.name = name;
    if (email) updates.email = email.toLowerCase().trim();
    if (password) updates.passwordHash = bcrypt.hashSync(password, 10);
    if (role) updates.role = role.toUpperCase();
    if (bloodGroup) updates.bloodGroup = bloodGroup;
    if (phone !== undefined) updates.phone = phone;
    if (address !== undefined) updates.address = address;
    if (age !== undefined) updates.age = age ? Number(age) : null;
    if (gender) updates.gender = gender;
    if (weight !== undefined) updates.weight = weight ? Number(weight) : null;
    if (status) updates.status = status.toUpperCase();
    if (medicalHistory !== undefined) updates.medicalHistory = medicalHistory;
    if (emergencyContact !== undefined) updates.emergencyContact = emergencyContact;
    if (healthEligibility !== undefined) updates.healthEligibility = healthEligibility;

    const updated = db.updateUser(id, updates);

    db.addAuditLog({
      userId: req.user.id,
      userName: req.user.name,
      role: req.user.role,
      action: 'ADMIN_USER_UPDATE',
      details: `Admin updated user ${updated.name} (${updated.id})`
    });

    const { passwordHash: _, ...sanitizedUser } = updated;
    return res.status(200).json({
      message: 'User updated successfully!',
      user: sanitizedUser
    });
  } catch (err) {
    console.error('Update user error:', err);
    return res.status(500).json({ message: 'Failed to update user.' });
  }
};

export const deleteUser = (req, res) => {
  try {
    const { id } = req.params;
    if (id === req.user.id) {
      return res.status(400).json({ message: 'You cannot delete your own admin account.' });
    }

    const existing = db.getUserById(id);
    if (!existing) {
      return res.status(404).json({ message: 'User not found.' });
    }

    db.deleteUser(id);

    db.addAuditLog({
      userId: req.user.id,
      userName: req.user.name,
      role: req.user.role,
      action: 'ADMIN_USER_DELETE',
      details: `Admin deleted user ${existing.name} (${existing.email}, Role: ${existing.role})`
    });

    return res.status(200).json({
      message: `User ${existing.name} was successfully deleted.`
    });
  } catch (err) {
    console.error('Delete user error:', err);
    return res.status(500).json({ message: 'Failed to delete user.' });
  }
};
