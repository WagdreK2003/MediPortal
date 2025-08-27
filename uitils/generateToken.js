import jwt from 'jsonwebtoken';


export const signToken = (payload, expiresIn = '7d') => jwt.sign(payload, process.env.JWT_SECRET, { expiresIn });
export const verifyToken = (token) => {
try { return jwt.verify(token, process.env.JWT_SECRET); } catch { return null; }
};