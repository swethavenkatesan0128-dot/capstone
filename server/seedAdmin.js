import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
const {MONGO_URI,ADMIN_EMAIL,ADMIN_PASSWORD}=process.env;
if(!MONGO_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD || ADMIN_PASSWORD.length<8 || Buffer.byteLength(ADMIN_PASSWORD)>72) throw new Error('Set MONGO_URI, ADMIN_EMAIL and ADMIN_PASSWORD (8–72 bytes)');
try {
 await mongoose.connect(MONGO_URI);
 if(await User.findOne({email:ADMIN_EMAIL.toLowerCase().trim()})) throw new Error('Email already exists; use a new admin email');
 await User.create({name:'Municipal Admin',email:ADMIN_EMAIL,password:await bcrypt.hash(ADMIN_PASSWORD,12),role:'admin'});
 console.log('Admin created');
} finally {await mongoose.disconnect();}
