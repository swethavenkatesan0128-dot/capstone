import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import reportRoutes from './routes/reportRoutes.js';
if(!process.env.MONGO_URI || !process.env.JWT_SECRET) throw new Error('Set MONGO_URI and JWT_SECRET in server/.env');
const app=express();
app.use(cors({origin:process.env.CLIENT_URL || 'http://localhost:5173'}));
app.use(express.json({limit:'32kb'}));
app.get('/api/health',(req,res)=>res.json({ok:true}));
app.use('/api/auth',authRoutes);
app.use('/api/reports',reportRoutes);
try {
 await mongoose.connect(process.env.MONGO_URI);
 app.listen(process.env.PORT || 5000,()=>console.log('MongoDB connected. Server running.'));
} catch(e){console.error('Database connection failed:',e.message);process.exit(1);}
