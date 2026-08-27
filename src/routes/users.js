const router=require('express').Router(); const auth=require('../middlewares/auth'); const c=require('../controllers/userController');
router.use(auth);
router.get('/by-account/:accountNumber',c.byAccount);
router.get('/by-registration/:registrationNumber',c.byRegistration);
router.get('/active-logins',c.activeLogins);
router.get('/',c.list); router.get('/:userId',c.detail); router.post('/',c.add); router.put('/:userId',c.edit); router.delete('/:userId',c.del);
module.exports=router;
