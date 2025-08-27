import User from '../models/user.js';


// Public list of doctors for patients to choose
export const listDoctors = async (req, res, next) => {
try {
const docs = await User.find({ role: 'doctor', blocked: false }).select('name email specialization availableSlots');
res.json(docs);
} catch (e) { next(e); }
};


// Current user profile
export const me = async (req, res, next) => {
try {
const user = await User.findById(req.user.id).select('-password');
res.json(user);
} catch (e) { next(e); }
};


// Doctor sets schedule availability
export const setAvailability = async (req, res, next) => {
try {
const { availableSlots } = req.body; // array of ISO strings
const user = await User.findByIdAndUpdate(req.user.id, { availableSlots }, { new: true });
res.json({ availableSlots: user.availableSlots });
} catch (e) { next(e); }
};


// Admin: list users
export const adminListUsers = async (req, res, next) => {
try {
const users = await User.find().select('name email role blocked');
res.json(users);
} catch (e) { next(e); }
};


// Admin: block/unblock user
export const adminSetBlocked = async (req, res, next) => {
try {
const { id } = req.params;
const { blocked } = req.body;
const user = await User.findByIdAndUpdate(id, { blocked }, { new: true });
res.json({ id: user._id, blocked: user.blocked });
} catch (e) { next(e); }
};