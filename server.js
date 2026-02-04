const express=require('express');
const app=express();
const mongoose=require('mongoose');
const listRouter=require('./Routers/listRouter');
//-------------------------------------------------
const urldb='mongodb+srv://toleenmherat7_db_user:tkhm2005@cluster1.ewfi1wg.mongodb.net/To_Do_List?retryWrites=true&w=majority'
//connect to Data Base
mongoose.connect(urldb)
.then(()=>{app.listen(3000);})
.catch((err)=>console.log(err));
//----------------------------------------------------

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(express.static('public'));


//-----------routes--------------------------------------------

app.use(listRouter);


//----------------------------------------------------------

