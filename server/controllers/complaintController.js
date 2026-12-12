// Complaint CRUD + dashboard statistics controllers.
// All handlers are async and forward errors with next(err) to errorMiddleware.
const Complaint = require('../models/Complaint');
const { escapeRegExp } = require('../middleware/errorMiddleware');

// @desc    Create a new complaint
// @route   POST /api/complaints
const createComplaint = async (req, res, next) => {
  try {
    const {
      title,
      description,
      category,
      location,
      impact,
      urgency,
      priority,
      reportedBy,
      image,
    } = req.body;

    const complaint = await Complaint.create({
      title,
      description,
      category,
      location,
      impact,
      urgency,
      priority, // optional — model derives it from urgency when omitted
      reportedBy,
      image,
      status: 'open',
    });

    res.status(201).json({ success: true, data: complaint });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all complaints (search + status/category/priority filters, newest first)
// @route   GET /api/complaints?search=&status=&category=&priority=
const getComplaints = async (req, res, next) => {
  try {
    const filter = {};

    if (req.query.search) {
      const regex = new RegExp(escapeRegExp(req.query.search), 'i');
      filter.$or = [{ title: regex }, { category: regex }, { location: regex }];
    }
    if (req.query.status) filter.status = req.query.status;
    if (req.query.category) filter.category = req.query.category;
    if (req.query.priority) filter.priority = req.query.priority;

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: complaints.length,
      data: complaints,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single complaint
// @route   GET /api/complaints/:id
const getComplaintById = async (req, res, next) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res
        .status(404)
        .json({ success: false, message: 'Complaint not found' });
    }

    res.status(200).json({ success: true, data: complaint });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a complaint (partial updates allowed)
// @route   PUT/PATCH /api/complaints/:id
const updateComplaint = async (req, res, next) => {
  try {
    const allowed = [
      'title',
      'description',
      'category',
      'location',
      'impact',
      'urgency',
      'priority',
      'status',
      'reportedBy',
      'image',
    ];

    const updates = {};
    allowed.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const complaint = await Complaint.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!complaint) {
      return res
        .status(404)
        .json({ success: false, message: 'Complaint not found' });
    }

    res.status(200).json({ success: true, data: complaint });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a complaint
// @route   DELETE /api/complaints/:id
const deleteComplaint = async (req, res, next) => {
  try {
    const complaint = await Complaint.findByIdAndDelete(req.params.id);

    if (!complaint) {
      return res
        .status(404)
        .json({ success: false, message: 'Complaint not found' });
    }

    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};

// @desc    Dashboard statistics (totals by status and by category)
// @route   GET /api/complaints/stats
const getDashboardStats = async (req, res, next) => {
  try {
    const [total, open, inProgress, resolved, byCategory] = await Promise.all([
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: 'open' }),
      Complaint.countDocuments({ status: 'in-progress' }),
      Complaint.countDocuments({ status: 'resolved' }),
      Complaint.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
    ]);

    const categoryCounts = {};
    byCategory.forEach(({ _id, count }) => {
      categoryCounts[_id] = count;
    });

    res.status(200).json({
      success: true,
      data: {
        total,
        open,
        inProgress,
        resolved,
        byCategory: categoryCounts,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
  getDashboardStats,
};
