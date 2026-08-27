const express=require('express'); const cors=require('cors'); const morgan=require('morgan');
const auth=require('./routes/auth'); const users=require('./routes/users'); const error=require('./middlewares/error');
const app=express(); app.use(cors()); app.use(express.json()); app.use(morgan('dev'));
app.get('/health',(req,res)=>res.json({status:'ok'})); app.use('/api/v1/auth',auth); app.use('/api/v1/users',users); app.use(error);
module.exports=app;
