import { verifyToken } from '../uitils/generateToken.js';
import User from '../models/user.js';


export const protect = async (req, res, next) => {
const authHeader = req.headers.authorization || '';
const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
if (!token) return res.status(401).json({ message: 'No token provided' });
const payload = verifyToken(token);
if (!payload) return res.status(401).json({ message: 'Invalid token' });
const user = await User.findById(payload.id);
if (!user || user.blocked) return res.status(403).json({ message: 'Forbidden' });
req.user = { id: user._id.toString(), role: user.role, name: user.name };
next();
};


export const allowRoles = (...roles) => (req, res, next) => {
if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
if (!roles.includes(req.user.role)) return res.status(403).json({ message: 'Forbidden' });
next();
};