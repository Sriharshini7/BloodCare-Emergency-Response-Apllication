import db from '../config/database.js';

export const getDonorDashboard = (req, res) => {
  try {
    const user = db.getUserById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'Donor not found.' });
    }

    const donations = db.getDonations().filter(d => d.donorId === user.id);
    const camps = db.getCamps().filter(c => c.status === 'UPCOMING');

    // Calculate eligibility (56 days cooldown)
    let isEligible = true;
    let daysUntilEligible = 0;
    let nextEligibleDate = new Date();

    if (user.lastDonationDate) {
      const lastDate = new Date(user.lastDonationDate);
      const cooldownMs = 56 * 24 * 60 * 60 * 1000;
      nextEligibleDate = new Date(lastDate.getTime() + cooldownMs);
      const now = new Date();
      if (now < nextEligibleDate) {
        isEligible = false;
        daysUntilEligible = Math.ceil((nextEligibleDate - now) / (1000 * 60 * 60 * 24));
      }
    }

    const badges = [];
    if (donations.length >= 1) badges.push({ name: 'First Drop Hero', tier: 'Bronze', desc: 'Completed 1st donation' });
    if (donations.length >= 5) badges.push({ name: 'Silver Guardian', tier: 'Silver', desc: 'Completed 5+ donations' });
    if (donations.length >= 10) badges.push({ name: 'Gold LifeSaver', tier: 'Gold', desc: 'Completed 10+ donations' });

    return res.status(200).json({
      donor: {
        id: user.id,
        name: user.name,
        email: user.email,
        bloodGroup: user.bloodGroup,
        phone: user.phone,
        address: user.address,
        age: user.age,
        gender: user.gender,
        weight: user.weight,
        healthEligibility: user.healthEligibility,
        lastDonationDate: user.lastDonationDate,
        totalDonations: donations.length
      },
      eligibility: {
        isEligible,
        daysUntilEligible,
        nextEligibleDate: nextEligibleDate.toISOString().split('T')[0]
      },
      donations,
      badges,
      upcomingCamps: camps
    });
  } catch (err) {
    console.error('Donor dashboard error:', err);
    return res.status(500).json({ message: 'Failed to retrieve donor dashboard.' });
  }
};

export const getDonationHistory = (req, res) => {
  try {
    const donorId = req.user.role === 'DONOR' ? req.user.id : req.query.donorId;
    let donations = db.getDonations();

    if (donorId) {
      donations = donations.filter(d => d.donorId === donorId);
    }

    return res.status(200).json(donations);
  } catch (err) {
    console.error('Get donation history error:', err);
    return res.status(500).json({ message: 'Failed to retrieve donation history.' });
  }
};

export const recordDonation = (req, res) => {
  try {
    const {
      donorId,
      donorName,
      bloodGroup,
      units = 450,
      bloodPressure = '120/80',
      hemoglobin = 14.5,
      campName = 'LifeFlow Main Center',
      component = 'Whole Blood',
      storageLocation = 'Main Blood Bank Fridge / Shelf 1'
    } = req.body;

    let targetDonor = null;
    if (donorId) {
      targetDonor = db.getUserById(donorId);
    }

    const resolvedBloodGroup = targetDonor ? targetDonor.bloodGroup : (bloodGroup || 'O+');
    const resolvedDonorName = targetDonor ? targetDonor.name : (donorName || 'Voluntary Donor');

    // Create Blood Bag in Inventory
    const bagId = `BAG-${Math.floor(1000 + Math.random() * 9000)}`;
    const newInventory = db.createInventory({
      bagId,
      bloodGroup: resolvedBloodGroup,
      component,
      units: Number(units),
      donorId: targetDonor ? targetDonor.id : null,
      donorName: resolvedDonorName,
      collectedDate: new Date().toISOString(),
      storageLocation,
      notes: `BP: ${bloodPressure}, Hb: ${hemoglobin} g/dL`,
      status: 'Available'
    });

    // Record Donation
    const newDonation = db.createDonation({
      donorId: targetDonor ? targetDonor.id : null,
      donorName: resolvedDonorName,
      bloodGroup: resolvedBloodGroup,
      bagId,
      units: Number(units),
      bloodPressure,
      hemoglobin: Number(hemoglobin),
      campName,
      status: 'COMPLETED'
    });

    // Update Donor profile
    if (targetDonor) {
      const currentDonations = (targetDonor.totalDonations || 0) + 1;
      db.updateUser(targetDonor.id, {
        lastDonationDate: new Date().toISOString(),
        totalDonations: currentDonations
      });
    }

    db.addAuditLog({
      userId: req.user.id,
      userName: req.user.name,
      role: req.user.role,
      action: 'DONATION_RECORD',
      details: `Recorded blood donation for ${resolvedDonorName} (${resolvedBloodGroup}), created bag ${bagId}`
    });

    return res.status(201).json({
      message: 'Donation recorded and blood unit added to inventory successfully!',
      donation: newDonation,
      inventoryItem: newInventory
    });
  } catch (err) {
    console.error('Record donation error:', err);
    return res.status(500).json({ message: 'Failed to record donation.' });
  }
};
