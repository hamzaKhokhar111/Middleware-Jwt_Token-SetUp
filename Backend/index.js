import express from 'express';
import Userrouter from './Route/User.route.js';
import dotenv from 'dotenv';
const app= express();
import cors from 'cors'
import { connectDB } from './db/connectDB.js';
import cookieParser from "cookie-parser";

dotenv.config();

const PORT = process.env.PORT || 3000;


app.use(cors({
  origin: 'http://localhost:5173', // frontend origin allow karo
  credentials: true
}));


//Middleware
app.use(express.json());
app.use(cookieParser());

app.use('/api/user',Userrouter)


connectDB();

app.listen(process.env.PORT, ()=>{
console.log(`Server is Runing ON ${PORT}`)
})


app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  return res.status(statusCode).json({
    success: false,
    statusCode,
    message,
  });
});