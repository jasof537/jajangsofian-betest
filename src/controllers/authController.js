const { login } = require('../services/authService');
async function loginController(req,res,next){ try { res.json(await login(req.body.accountId, req.body.password)); } catch(e){ e.status ? res.status(e.status).json({message:e.message}) : next(e); } }
module.exports = { loginController };
