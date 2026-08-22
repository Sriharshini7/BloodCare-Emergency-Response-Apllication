import db from '../config/database.js';

export const createRequest = (req, res) => {
  try {
    const {
      bloodGroup,
      unitsNeeded = 1,
      component = 'Whole Blood',
      hospitalName,
      doctorName,
      doctorContact,
      urgency = 'NORMAL',
      notes = ''
    } = req.body;

    if (!bloodGroup || !hospitalName) {
      return res.status(400).json({ message: 'Blood group and hospital name are required.' });
    }

    const patientId = req.user.role === 'PATIENT' ? req.user.id : (req.body.patientId || req.user.id);
    const patientName = req.user.role === 'PATIENT' ? req.user.name : (req.body.patientName || req.user.name);

    const newReq = db.createRequest({
      patientId,
      patientName,
      bloodGroup,
      unitsNeeded: Number(unitsNeeded),
      component,
      hospitalName,
      doctorName: doctorName || 'Attending Physician',
      doctorContact: doctorContact || '',
      urgency: urgency.toUpperCase(),
      status: 'PENDING',
      notes
    });

    db.addAuditLog({
      userId: req.user.id,
      userName: req.user.name,
      role: req.user.role,
      action: 'REQUEST_CREATE',
      details: `Requisition submitted: ${newReq.unitsNeeded} unit(s) of ${newReq.bloodGroup} for ${newReq.patientName} at ${newReq.hospitalName} [Urgency: ${newReq.urgency}]`
    });

    return res.status(201).json({
      message: 'Blood requisition submitted successfully! Our staff will review it promptly.',
      request: newReq
    });
  } catch (err) {
    console.error('Create request error:', err);
    return res.status(500).json({ message: 'Failed to create blood request.' });
  }
};

export const getAllRequests = (req, res) => {
  try {
    const { status, urgency, bloodGroup, search } = req.query;
    let requests = db.getRequests();

    if (status) {
      requests = requests.filter(r => r.status.toUpperCase() === status.toUpperCase());
    }

    if (urgency) {
      requests = requests.filter(r => r.urgency.toUpperCase() === urgency.toUpperCase());
    }

    if (bloodGroup) {
      requests = requests.filter(r => r.bloodGroup.toUpperCase() === bloodGroup.toUpperCase());
    }

    if (search) {
      const q = search.toLowerCase();
      requests = requests.filter(r =>
        (r.patientName && r.patientName.toLowerCase().includes(q)) ||
        (r.hospitalName && r.hospitalName.toLowerCase().includes(q)) ||
        (r.doctorName && r.doctorName.toLowerCase().includes(q)) ||
        (r.bloodGroup && r.bloodGroup.toLowerCase().includes(q)) ||
        (r.id && r.id.toLowerCase().includes(q))
      );
    }

    return res.status(200).json(requests);
  } catch (err) {
    console.error('Get all requests error:', err);
    return res.status(500).json({ message: 'Failed to retrieve blood requests.' });
  }
};

export const getMyRequests = (req, res) => {
  try {
    const requests = db.getRequests().filter(r => r.patientId === req.user.id);
    return res.status(200).json(requests);
  } catch (err) {
    console.error('Get my requests error:', err);
    return res.status(500).json({ message: 'Failed to retrieve patient history.' });
  }
};

export const getRequestById = (req, res) => {
  try {
    const request = db.getRequestById(req.params.id);
    if (!request) {
      return res.status(404).json({ message: 'Blood request not found.' });
    }

    // If patient, ensure they own it unless staff/admin
    if (req.user.role === 'PATIENT' && request.patientId !== req.user.id) {
      return res.status(403).json({ message: 'Access denied to this request.' });
    }

    return res.status(200).json(request);
  } catch (err) {
    console.error('Get request by id error:', err);
    return res.status(500).json({ message: 'Failed to retrieve blood request.' });
  }
};

export const updateRequestStatus = (req, res) => {
  try {
    const { id } = req.params;
    const request = db.getRequestById(id);
    if (!request) {
      return res.status(404).json({ message: 'Blood request not found.' });
    }

    const { status, rejectionReason, allocatedBags, notes } = req.body;

    const validStatuses = ['PENDING', 'APPROVED', 'DISPATCHED', 'FULFILLED', 'REJECTED'];
    if (status && !validStatuses.includes(status.toUpperCase())) {
      return res.status(400).json({ message: `Invalid status. Must be one of: ${validStatuses.join(', ')}` });
    }

    const updates = {};
    if (status) updates.status = status.toUpperCase();
    if (rejectionReason !== undefined) updates.rejectionReason = rejectionReason;
    if (allocatedBags !== undefined) updates.allocatedBags = allocatedBags;
    if (notes !== undefined) updates.notes = notes;

    if (status === 'FULFILLED' && !request.fulfilledDate) {
      updates.fulfilledDate = new Date().toISOString();
      
      // If bags were allocated, mark them as 'Transfused'
      if (allocatedBags && allocatedBags.length > 0) {
        allocatedBags.forEach(bagId => {
          const invItem = db.getInventory().find(i => i.bagId === bagId);
          if (invItem) {
            db.updateInventory(invItem.id, { status: 'Transfused' });
          }
        });
      }
    }

    if (status === 'APPROVED' && allocatedBags && allocatedBags.length > 0) {
      // Mark bags as 'Reserved'
      allocatedBags.forEach(bagId => {
        const invItem = db.getInventory().find(i => i.bagId === bagId && i.status === 'Available');
        if (invItem) {
          db.updateInventory(invItem.id, { status: 'Reserved' });
        }
      });
    }

    const updated = db.updateRequest(id, updates);

    db.addAuditLog({
      userId: req.user.id,
      userName: req.user.name,
      role: req.user.role,
      action: 'REQUEST_STATUS_UPDATE',
      details: `Request ${id} status updated to ${updated.status} by ${req.user.name}`
    });

    return res.status(200).json({
      message: `Request status updated to ${updated.status}`,
      request: updated
    });
  } catch (err) {
    console.error('Update request status error:', err);
    return res.status(500).json({ message: 'Failed to update request status.' });
  }
};
