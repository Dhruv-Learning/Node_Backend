const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  student_name:{
    type:String,
  },
  roll_no:{
    type:Number,
},
  std:{
    type:String,
  }
});

module.exports = mongoose.model("Student", studentSchema);


 