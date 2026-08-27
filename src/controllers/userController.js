const service = require('../services/userService');
const notFound = (res) => res.status(404).json({message:'User not found'});
async function list(req,res,next){try{res.json(await service.list(req.query));}catch(e){next(e)}}
async function detail(req,res,next){try{const x=await service.getById(req.params.userId); x?res.json(x):notFound(res)}catch(e){next(e)}}
async function add(req,res,next){try{res.status(201).json(await service.create(req.body));}catch(e){next(e)}}
async function edit(req,res,next){try{const x=await service.update(req.params.userId,req.body); x?res.json(x):notFound(res)}catch(e){next(e)}}
async function del(req,res,next){try{const x=await service.remove(req.params.userId); x?res.status(204).send():notFound(res)}catch(e){next(e)}}
async function byAccount(req,res,next){try{const x=await service.getByAccountNumber(req.params.accountNumber); x?res.json(x):notFound(res)}catch(e){next(e)}}
async function byRegistration(req,res,next){try{const x=await service.getByRegistrationNumber(req.params.registrationNumber); x?res.json(x):notFound(res)}catch(e){next(e)}}
async function activeLogins(req,res,next){try{const AccountLogin=require('../models/AccountLogin'); const days=Number(req.query.days||3); const since=new Date(Date.now()-days*86400000); res.json(await AccountLogin.find({lastLoginDateTime:{$gt:since}}).select('-password').lean());}catch(e){next(e)}}
module.exports={list,detail,add,edit,del,byAccount,byRegistration,activeLogins};
