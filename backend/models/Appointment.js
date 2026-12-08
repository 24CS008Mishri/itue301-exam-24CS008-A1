const mongoose=require('mongoose');
const {slots,progress}=require('../utils/constants');
const schema=new mongoose.Schema({appointmentNo:{type:String,required:true,unique:true},patientId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},doctorId:{type:mongoose.Schema.Types.ObjectId,ref:'Doctor',required:true},date:{type:Date,required:true},timeSlot:{type:String,enum:slots,required:true},visitType:{type:String,enum:['in-person','video'],default:'in-person'},fee:{type:Number,min:0,required:true},status:{type:String,enum:[...progress,'cancelled'],default:'booked'}},{timestamps:true,collection:'Appointment'});
schema.index({doctorId:1,date:1,timeSlot:1},{unique:true,partialFilterExpression:{status:{$in:progress}},name:'unique_active_slot'});
schema.index({patientId:1,date:-1});
module.exports=mongoose.model('Appointment',schema);
