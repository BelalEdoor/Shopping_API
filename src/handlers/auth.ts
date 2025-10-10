import express from 'express';
import * as userModel from '../models/user';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();
const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const u = await userModel.createUser(req.body);
    const token = jwt.sign({id: u.id, email: u.email}, process.env.JWT_SECRET || 'secret');
    res.json({user: u, token});
  } catch (err:any) {
    res.status(400).json({error: err.message});
  }
});

router.post('/login', async (req, res) => {
  try {
    const {email, password} = req.body;
    const u = await userModel.authenticate(email, password);
    if (!u) return res.status(401).json({error:'invalid credentials'});
    const token = jwt.sign({id: u.id, email: u.email}, process.env.JWT_SECRET || 'secret');
    res.json({user: u, token});
  } catch (err:any) {
    res.status(400).json({error: err.message});
  }
});

export default router;
