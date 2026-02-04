const mongoose=require('mongoose');
const Schema=mongoose.Schema;


const taskSchema=new Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    task:{
        type:String,
        required:true
    },


},{timestamps:true});

const taskModel=mongoose.model('Task',taskSchema);

module.exports=taskModel;