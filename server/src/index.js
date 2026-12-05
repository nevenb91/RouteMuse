import 'dotenv/config';import mongoose from 'mongoose';import app from './app.js';
const required=['MONGODB_URI','JWT_SECRET'];for(const key of required)if(!process.env[key]){console.error(`Missing required environment variable: ${key}`);process.exit(1)}
if(process.env.JWT_SECRET.length<32){console.error('JWT_SECRET must be at least 32 characters.');process.exit(1)}
const port=Number(process.env.PORT)||5000;
try{await mongoose.connect(process.env.MONGODB_URI);console.log('Connected to MongoDB');app.listen(port,()=>console.log(`RouteMuse API listening on http://localhost:${port}`));}catch(error){console.error('Could not connect to MongoDB:',error.message);process.exit(1)}
