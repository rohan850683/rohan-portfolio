const Contact = require("../models/Contact");
const { sendOwnerNotification, sendConfirmationEmail } = require("../utils/sendEmail");

// @route POST /api/contact
// @access Public
const createContact = async (req, res, next) => {
  try {
    const { fullName, email, phone, subject, message, preferredContact } = req.body;

    // Basic duplicate-submission guard: same email + subject within last 60 seconds
    const recentDuplicate = await Contact.findOne({
      email,
      subject,
      createdAt: { $gte: new Date(Date.now() - 60 * 1000) },
    });
    if (recentDuplicate) {
      return res.status(429).json({
        success: false,
        message: "This message was already submitted. Please wait a moment before resubmitting.",
      });
    }

    const contact = await Contact.create({
      fullName,
      email,
      phone,
      subject,
      message,
      preferredContact,
      ipAddress: req.ip,
    });

    // Fire-and-forget emails; don't block the response on email delivery issues
    Promise.allSettled([sendOwnerNotification(contact), sendConfirmationEmail(contact)]).then((results) => {
      results.forEach((r) => {
        if (r.status === "rejected") console.error("Email delivery failed:", r.reason?.message);
      });
    });

    res.status(201).json({
      success: true,
      message: "Your message has been sent. Check your inbox for a confirmation email.",
      data: { id: contact._id },
    });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/contact
// @access Private (admin)
const getContacts = async (req, res, next) => {
  try {
    const { status, search, page = 1, limit = 20 } = req.query;
    const query = {};

    if (status && status !== "all") query.status = status;
    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { subject: { $regex: search, $options: "i" } },
        { message: { $regex: search, $options: "i" } },
      ];
    }

    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.min(100, Number(limit));

    const [contacts, total, statusCounts] = await Promise.all([
      Contact.find(query)
        .sort({ createdAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum),
      Contact.countDocuments(query),
      Contact.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
    ]);

    res.json({
      success: true,
      data: contacts,
      pagination: { total, page: pageNum, pages: Math.ceil(total / limitNum) },
      stats: statusCounts.reduce((acc, s) => ({ ...acc, [s._id]: s.count }), {}),
    });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/contact/:id
// @access Private (admin)
const getContactById = async (req, res, next) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.status(404).json({ success: false, message: "Enquiry not found" });
    res.json({ success: true, data: contact });
  } catch (error) {
    next(error);
  }
};

// @route PATCH /api/contact/:id
// @access Private (admin)
const updateContact = async (req, res, next) => {
  try {
    const { status } = req.body;
    const allowed = ["unread", "read", "responded", "archived"];
    if (status && !allowed.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status value" });
    }

    const contact = await Contact.findByIdAndUpdate(req.params.id, { status }, { new: true, runValidators: true });
    if (!contact) return res.status(404).json({ success: false, message: "Enquiry not found" });

    res.json({ success: true, message: "Enquiry updated", data: contact });
  } catch (error) {
    next(error);
  }
};

// @route DELETE /api/contact/:id
// @access Private (admin)
const deleteContact = async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) return res.status(404).json({ success: false, message: "Enquiry not found" });
    res.json({ success: true, message: "Enquiry deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = { createContact, getContacts, getContactById, updateContact, deleteContact };
