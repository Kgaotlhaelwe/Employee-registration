const router=require('express').Router();
const c=require('../controllers/employeeController');
router.get('/',c.index);router.get('/add',c.create);router.post('/add',c.store);router.get('/edit/:id',c.edit);router.post('/edit/:id',c.update);
module.exports=router;
