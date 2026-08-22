import db from '../config/database.js';

export const getCamps = (req, res) => {
  try {
    const { status } = req.query;
    let camps = db.getCamps();
    if (status) {
      camps = camps.filter(c => c.status === status.toUpperCase());
    }
    return res.status(200).json(camps);
  } catch (err) {
    console.error('Get camps error:', err);
    return res.status(500).json({ message: 'Failed to retrieve camps.' });
  }
};

export const createCamp = (req, res) => {
  try {
    const { name, organizer, location, date, time, targetUnits, contactPhone } = req.body;
    if (!name || !location || !date) {
      return res.status(400).json({ message: 'Name, location, and date are required.' });
    }

    const camp = db.createCamp({
      name,
      organizer: organizer || 'LifeFlow Community Partners',
      location,
      date,
      time: time || '09:00 AM - 04:00 PM',
      targetUnits: targetUnits ? Number(targetUnits) : 100,
      contactPhone: contactPhone || ''
    });

    db.addAuditLog({
      userId: req.user.id,
      userName: req.user.name,
      role: req.user.role,
      action: 'CAMP_CREATE',
      details: `Created donation camp "${camp.name}" at ${camp.location}`
    });

    return res.status(201).json({
      message: 'Donation drive scheduled successfully!',
      camp
    });
  } catch (err) {
    console.error('Create camp error:', err);
    return res.status(500).json({ message: 'Failed to create camp.' });
  }
};

export const updateCamp = (req, res) => {
  try {
    const { id } = req.params;
    const existing = db.getCamps().find(c => c.id === id);
    if (!existing) {
      return res.status(404).json({ message: 'Camp not found.' });
    }

    const updated = db.updateCamp(id, req.body);
    return res.status(200).json({
      message: 'Camp updated successfully!',
      camp: updated
    });
  } catch (err) {
    console.error('Update camp error:', err);
    return res.status(500).json({ message: 'Failed to update camp.' });
  }
};

export const deleteCamp = (req, res) => {
  try {
    const { id } = req.params;
    const deleted = db.deleteCamp(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Camp not found.' });
    }
    return res.status(200).json({ message: 'Camp removed successfully.' });
  } catch (err) {
    console.error('Delete camp error:', err);
    return res.status(500).json({ message: 'Failed to delete camp.' });
  }
};
