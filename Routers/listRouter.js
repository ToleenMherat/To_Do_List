const express=require('express');
const router=express.Router();
const control=require('../Controllers/listCont');

router.get('/',control.getIndex);

router.get('/login',control.getLogin);


router.get('/register',control.getRegister);

router.post('/register',control.postRegister);


router.post('/login',control.postLogin);


router.get('/list',control.getList);

router.post('/list',control.postList);


router.get('/delete/:id',control.getDelete);

router.use(control.errorMsg);





module.exports=router;





