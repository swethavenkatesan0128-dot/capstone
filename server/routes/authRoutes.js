import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
const router = express.Router();
const safe = u => ({id:u._id,name:u.name,email:u.email,role:u.role});
router.post('/register', async(req,res)=>{
 try {
  const {name,email,password} = req.body;
  if(typeof name !== 'string' || !name.trim() || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password)>72)
   return res.status(400).json({message:'Enter a name, valid email and password (8–72 bytes)'});
  const user = await User.create({name,email,password:await bcrypt.hash(password,12),role:'user'});
  res.status(201).json(safe(user));
 } catch(e) {res.status(e.code===11000?409:400).json({message:e.code===11000?'Email already registered':'Registration failed'});}
});
router.post('/login', async(req,res)=>{
 try {
  const {email,password} = req.body;
  if(typeof email !== 'string' || typeof password !== 'string' || Buffer.byteLength(password)>72) return res.status(400).json({message:'Invalid login'});
  const user = await User.findOne({email:email.trim().toLowerCase()}).select('+password');
  if(!user || !(await bcrypt.compare(password,user.password))) return res.status(401).json({message:'Invalid email or password'});
  const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'1h'});
  res.json({token,user:safe(user)});
 } catch {res.status(500).json({message:'Login failed'});}
});
export default router;
