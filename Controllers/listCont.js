const TModel=require('../models/TaskModel');
const UModel=require('../models/UserModel');

// getIndex, getLogin, getRegister,getList
//postRegister, postLogin,postList
//delete, error

const getIndex=(req,res)=>{
res.render('index.ejs',{title:'Index'});
}
//-------------------------------------
const getLogin=(req,res)=>{
    res.render('login.ejs',{title:"Login"});
};
//--------------------------------------
const getRegister=(req,res)=>{
res.render('Register.ejs',{title:"Register"})}
//----------------------------------------
const postRegister=(req,res)=>{
let newuser=new UModel(req.body);
newuser.save()
.then(()=>{res.redirect(`/login`)})
.catch((err)=>{console.log(err)});
}
//--------------------------------------
const postLogin=(req, res) => {
    let {email} = req.body;
    UModel.findOne({email:email.trim()})
    .then((user) => {
        if (!user) {
            console.log("User not found");
            return res.redirect('/login'); // إعادة توجيه إذا الإيميل غير موجود
        }
        res.redirect(`/list?name=${user.name}&id=${user.id}`);
    })
    .catch((err) => {
        console.log(err);
        res.redirect('/login'); // إعادة توجيه في حالة الخطأ
    });
}
//----------------------------------
const getList=(req,res)=>{
    const id=req.query.id;
    const name=req.query.name;// quere for data after ?
    TModel.find({userId:id}).then((result)=>{
res.render('list.ejs',{tasks:result,Uname:name,userId:id,title:"List"});})
.catch((err)=>res.render('error.ejs',{title:'Error404'}));
}
//---------------------------------------------------
const postList=(req,res)=>{
    const task=new TModel(req.body);
    task.save()
    .then(()=>res.redirect(`/list?name=${req.body.Uname}&id=${req.body.userId}`))
    .catch((err)=>console.log(err));

}
//-----------------------------------------------
const getDelete=(req,res)=>{
const taskId=req.params.id;
const userId = req.query.uid; 
const userName = req.query.uname;
TModel.findByIdAndDelete(taskId)
.then(()=>{
res.redirect(`/list?name=${userName}&id=${userId}`);
})
.catch((err)=> console.log(err))
}
//------------------------------------------
const errorMsg=(req,res)=>{
res.render('error.ejs',{title:'Error404'});
}


module.exports={
    getIndex,getLogin,getRegister,postRegister,
    postLogin,getList,postList,getDelete,errorMsg
}










