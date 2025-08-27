import bcrypt from 'bcryptjs';
import User from '../models/user.js';
import { signToken } from '../uitils/generateToken.js';


export const register = async (req, res, next) => {
try {
const { name, email, password, role, specialization } = req.body;
const exists = await User.findOne({ email });
if (exists) return res.status(409).json({ message: 'Email already registered' });
const hash = await bcrypt.hash(password, 10);
const user = await User.create({ name, email, password: hash, role: role || 'patient', specialization });
const token = signToken({ id: user._id, role: user.role });
res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
} catch (e) { next(e); }
};


export const login = async (req, res, next) => {
try {
const { email, password } = req.body;
const user = await User.findOne({ email });
if (!user) return res.status(401).json({ message: 'Invalid credentials' });
const ok = await bcrypt.compare(password, user.password);
if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
const token = signToken({ id: user._id, role: user.role });
res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
} catch (e) { next(e); }
};