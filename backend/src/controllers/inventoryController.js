import db from '../config/database.js';

export const getAllInventory = (req, res) => {
  try {
    const { bloodGroup, component, status, search, expiringSoon } = req.query;
    let items = db.getInventory();

    if (bloodGroup) {
      items = items.filter(i => i.bloodGroup.toUpperCase() === bloodGroup.toUpperCase());
    }

    if (component) {
      items = items.filter(i => i.component.toLowerCase() === component.toLowerCase());
    }

    if (status) {
      items = items.filter(i => i.status.toLowerCase() === status.toLowerCase());
    }

    if (search) {
      const q = search.toLowerCase();
      items = items.filter(i =>
        (i.bagId && i.bagId.toLowerCase().includes(q)) ||
        (i.donorName && i.donorName.toLowerCase().includes(q)) ||
        (i.storageLocation && i.storageLocation.toLowerCase().includes(q)) ||
        (i.bloodGroup && i.bloodGroup.toLowerCase().includes(q)) ||
        (i.notes && i.notes.toLowerCase().includes(q))
      );
    }

    if (expiringSoon === 'true') {
      const now = new Date();
      const in7Days = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
      items = items.filter(i => {
        if (!i.expiryDate) return false;
        const exp = new Date(i.expiryDate);
        return exp <= in7Days && i.status === 'Available';
      });
    }

    // Sort: newest or nearest expiring first
    items.sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate));

    return res.status(200).json(items);
  } catch (err) {
    console.error('Get inventory error:', err);
    return res.status(500).json({ message: 'Failed to retrieve inventory items.' });
  }
};

export const getInventoryById = (req, res) => {
  try {
    const item = db.getInventoryById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Blood unit not found.' });
    }
    return res.status(200).json(item);
  } catch (err) {
    console.error('Get inventory item error:', err);
    return res.status(500).json({ message: 'Failed to retrieve blood unit.' });
  }
};

export const createInventory = (req, res) => {
  try {
    const {
      bagId,
      bloodGroup,
      component = 'Whole Blood',
      units = 450,
      donorId,
      donorName,
      collectedDate,
      expiryDate,
      storageLocation = 'Main Blood Bank Fridge',
      notes = '',
      status = 'Available'
    } = req.body;

    if (!bloodGroup) {
      return res.status(400).json({ message: 'Blood group is required.' });
    }

    // Default expiry dates if not provided:
    // Whole Blood: 35 days, Red Blood Cells: 42 days, Platelets: 5 days, Plasma: 365 days
    let finalExpiry = expiryDate;
    if (!finalExpiry) {
      const now = collectedDate ? new Date(collectedDate) : new Date();
      let shelfDays = 35;
      if (component === 'Red Blood Cells') shelfDays = 42;
      else if (component === 'Platelets') shelfDays = 5;
      else if (component === 'Plasma') shelfDays = 365;

      finalExpiry = new Date(now.getTime() + shelfDays * 24 * 60 * 60 * 1000).toISOString();
    }

    const newItem = db.createInventory({
      bagId: bagId || `BAG-${Math.floor(1000 + Math.random() * 9000)}`,
      bloodGroup,
      component,
      units: Number(units),
      donorId: donorId || null,
      donorName: donorName || 'Voluntary Donor',
      collectedDate: collectedDate || new Date().toISOString(),
      expiryDate: finalExpiry,
      storageLocation,
      notes,
      status
    });

    db.addAuditLog({
      userId: req.user.id,
      userName: req.user.name,
      role: req.user.role,
      action: 'INVENTORY_CREATE',
      details: `Added new blood unit ${newItem.bagId} (${newItem.bloodGroup} - ${newItem.component}) to ${newItem.storageLocation}`
    });

    return res.status(201).json({
      message: 'Blood unit added to inventory successfully!',
      item: newItem
    });
  } catch (err) {
    console.error('Create inventory error:', err);
    return res.status(500).json({ message: 'Failed to add blood unit to inventory.' });
  }
};

export const updateInventory = (req, res) => {
  try {
    const { id } = req.params;
    const existing = db.getInventoryById(id);
    if (!existing) {
      return res.status(404).json({ message: 'Blood unit not found.' });
    }

    const {
      bagId,
      bloodGroup,
      component,
      units,
      donorName,
      collectedDate,
      expiryDate,
      storageLocation,
      notes,
      status
    } = req.body;

    const updates = {};
    if (bagId) updates.bagId = bagId;
    if (bloodGroup) updates.bloodGroup = bloodGroup;
    if (component) updates.component = component;
    if (units) updates.units = Number(units);
    if (donorName !== undefined) updates.donorName = donorName;
    if (collectedDate) updates.collectedDate = collectedDate;
    if (expiryDate) updates.expiryDate = expiryDate;
    if (storageLocation !== undefined) updates.storageLocation = storageLocation;
    if (notes !== undefined) updates.notes = notes;
    if (status) updates.status = status;

    const updated = db.updateInventory(id, updates);

    db.addAuditLog({
      userId: req.user.id,
      userName: req.user.name,
      role: req.user.role,
      action: 'INVENTORY_UPDATE',
      details: `Updated blood unit ${updated.bagId} (Status: ${updated.status}, Location: ${updated.storageLocation})`
    });

    return res.status(200).json({
      message: 'Blood unit updated successfully!',
      item: updated
    });
  } catch (err) {
    console.error('Update inventory error:', err);
    return res.status(500).json({ message: 'Failed to update blood unit.' });
  }
};

export const deleteInventory = (req, res) => {
  try {
    const { id } = req.params;
    const existing = db.getInventoryById(id);
    if (!existing) {
      return res.status(404).json({ message: 'Blood unit not found.' });
    }

    db.deleteInventory(id);

    db.addAuditLog({
      userId: req.user.id,
      userName: req.user.name,
      role: req.user.role,
      action: 'INVENTORY_DELETE',
      details: `Discarded/removed blood unit ${existing.bagId} (${existing.bloodGroup})`
    });

    return res.status(200).json({
      message: `Blood unit ${existing.bagId} removed from inventory successfully.`
    });
  } catch (err) {
    console.error('Delete inventory error:', err);
    return res.status(500).json({ message: 'Failed to delete blood unit.' });
  }
};
