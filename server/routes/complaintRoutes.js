// Complaint routes, mounted at /api/complaints in server.js.
// IMPORTANT: /stats is declared BEFORE /:id so Express does not treat
// the word "stats" as a complaint id.
const express = require('express');
const {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
  getDashboardStats,
} = require('../controllers/complaintController');
const { validateComplaint } = require('../middleware/errorMiddleware');

const router = express.Router();

router.get('/stats', getDashboardStats);

router
  .route('/')
  .post(validateComplaint, createComplaint)
  .get(getComplaints);

router
  .route('/:id')
  .get(getComplaintById)
  .put(validateComplaint, updateComplaint)
  .patch(validateComplaint, updateComplaint)
  .delete(deleteComplaint);

module.exports = router;
