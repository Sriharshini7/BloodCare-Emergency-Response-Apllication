import db from '../config/database.js';

export const getAuditLogs = (req, res) => {
  try {
    const logs = db.getAuditLogs();
    return res.status(200).json(logs);
  } catch (err) {
    console.error('Get audit logs error:', err);
    return res.status(500).json({ message: 'Failed to retrieve audit logs.' });
  }
};
