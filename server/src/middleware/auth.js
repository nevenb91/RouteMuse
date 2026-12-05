import jwt from 'jsonwebtoken';
import User from '../models/User.js';
export async function requireAuth(req,res,next){try{const token=req.cookies?.routeMuseSession;if(!token)return res.status(401).json({error:'Please sign in to continue.'});const payload=jwt.verify(token,process.env.JWT_SECRET);const user=await User.findById(payload.sub).select('_id name email role');if(!user)return res.status(401).json({error:'Your session has expired. Please sign in again.'});req.user=user;next();}catch{return res.status(401).json({error:'Your session has expired. Please sign in again.'});}}
export function requireWritable(req,res,next){if(req.user.role==='demo')return res.status(403).json({error:'Guest demo is read-only. Create an account to save your own trips.'});next();}
