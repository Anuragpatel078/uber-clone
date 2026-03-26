const userModel=require('../models/user.model');
const userService=require('../services/user.services');
const { validationResult } = require('express-validator');
const blackListTokenModel=require('../models/blackListToken.model');

module.exports.registerUser=async(req,res,next)=>{
 const errors=validationResult(req);
 if(!errors.isEmpty()){
  return res.status(400).json({errors:errors.array()});
 }
 
 const { firstname, lastname, email, password } = req.body;
 const isUserAlreadyExist=await userModel.findOne({email}); 
 if(isUserAlreadyExist){
  return res.status(400).json({message:'user with this email already exists'});
 }

 if(!firstname || !email || !password){
  return res.status(400).json({ message: 'firstname, email and password are required' });
 }

 const hashedPassword = await userModel.hashPassword(password);

 const user=await userService.createUser({
  firstname,
  lastname,
  email,
  password:hashedPassword
 });
 const token=user.generateAuthToken();
 res.status(201).json({token,user});
}

module.exports.loginUser=async(req,res,next)=>{
 const errors=validationResult(req);
 if(!errors.isEmpty()){
  return res.status(400).json({errors:errors.array()});
 }
 const { email, password } = req.body;
 const user=await userModel.findOne({email}).select('+password');
 if(!user){
  return res.status(401).json({message:'invalid email or password'});
 }
 const isMatch=await user.comparePassword(password);
 if(!isMatch){
  return res.status(401).json({message:'invalid email or password'});
 }

 const token=user.generateAuthToken();
 res.status(200).json({token,user});
}

module.exports.getUserProfile=async(req,res,next)=>{
 res.status(200).json(req.user);
}

module.exports.logoutUser=async(req,res,next)=>{
 const token = req.cookies?.token || req.headers?.authorization?.split(' ')[1];
 if(!token){
  return res.status(400).json({ message: 'No token provided' });
 }
 await blackListTokenModel.create({token});
 res.clearCookie('token');
 res.status(200).json({message:'logged out'});
}

