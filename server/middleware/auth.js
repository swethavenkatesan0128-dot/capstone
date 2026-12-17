import jwt from 'jsonwebtoken';
import User from '../models/User.js';
export async function auth(req,res,next) {
 try {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) return res.status(401).json({message:'Login required'});
  const payload = jwt.verify(header.slice(7), process.env.JWT_SECRET);
  const user = await User.findById(payload.id);
  if (!user) return res.status(401).json({message:'Invalid user'});
  req.user = user; next();
 } catch { res.status(401).json({message:'Invalid or expired token'}); }
}
export function admin(req,res,next) {
 if(req.user.role !== 'admin') return res.status(403).json({message:'Admin only'});
 next();
}
