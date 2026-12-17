import express from 'express';
import mongoose from 'mongoose';
import WasteReport from '../models/WasteReport.js';
import {auth,admin} from '../middleware/auth.js';
const router = express.Router();
router.use(auth);
router.param('id',(req,res,next,id)=>mongoose.isValidObjectId(id)?next():res.status(400).json({message:'Invalid ID'}));
const fields = b => ({area:b.area,landmark:b.landmark,description:b.description,wasteType:b.wasteType});
const fail = (res,e)=>res.status(e.name==='ValidationError'?400:500).json({message:e.name==='ValidationError'?e.message:'Request failed'});
router.post('/', async(req,res)=>{
 if(req.user.role !== 'user') return res.status(403).json({message:'User only'});
 try {res.status(201).json(await WasteReport.create({...fields(req.body),reportedBy:req.user._id}));} catch(e){fail(res,e);}
});
router.get('/mine', async(req,res)=>{
 try {res.json(await WasteReport.find({reportedBy:req.user._id}).sort({date:-1}));} catch(e){fail(res,e);}
});
router.get('/',admin,async(req,res)=>{
 try {
  const statuses=['Reported','In Progress','Collected'];
  if(req.query.status && !statuses.includes(req.query.status)) return res.status(400).json({message:'Invalid status'});
  res.json(await WasteReport.find(req.query.status?{status:req.query.status}:{}).populate('reportedBy','name email').sort({date:-1}));
 } catch(e){fail(res,e);}
});
router.patch('/:id',async(req,res)=>{
 try {
  let filter={_id:req.params.id}, update;
  if(req.user.role==='admin') {
   const transitions={'Reported':'In Progress','In Progress':'Collected'};
   const current=await WasteReport.findById(req.params.id);
   if(!current) return res.status(404).json({message:'Not found'});
   if(!transitions[current.status] || req.body.status!==transitions[current.status]) return res.status(400).json({message:'Invalid status transition'});
   filter.status=current.status; update={status:req.body.status};
  } else {
   filter.reportedBy=req.user._id; filter.status='Reported';
   update=Object.fromEntries(Object.entries(fields(req.body)).filter(([,v])=>v!==undefined));
  }
  const result=await WasteReport.findOneAndUpdate(filter,update,{new:true,runValidators:true});
  if(!result) return res.status(404).json({message:'Report not found or cannot be edited'});
  res.json(result);
 } catch(e){fail(res,e);}
});
router.delete('/:id',async(req,res)=>{
 try {
  const filter={_id:req.params.id};
  if(req.user.role!=='admin') {filter.reportedBy=req.user._id;filter.status='Reported';}
  const result=await WasteReport.findOneAndDelete(filter);
  if(!result) return res.status(404).json({message:'Report not found or cannot be deleted'});
  res.json({message:'Deleted'});
 } catch(e){fail(res,e);}
});
export default router;
