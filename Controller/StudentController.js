let Student = require("../Model/studentSchema");

//----Get Method----
const getStudent = async (req, res) => {
  try {
    const students = await Student.find({});
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: "Unable to fetch student data" });
  }
};

//-----GET Method by ID----
const getById = async (req, res) => {

  try{
    const id = Number(req.params.roll_no);
    console.log(id);
    
  const students = await Student.findOne({roll_no:id});
    res.status(200).json(students);
  console.log(students);

  if (!students) {
    return res.status(404).send({ message: "No prduct found" });
  }

}
catch(error){
  res.status(500).json({ message: `Unable to fetch student data by ID, ${error}` });
}

    
  }
  
//-----POST Method-----
const postStudent = (req, res) => {
  const { student_name, roll_no, std } = req.body;

  if (!student_name || !roll_no || !std) {
    return res.status(400).send({ message: "Please enter all details" });
  }
  const data = {
    student_name: student_name,
    roll_no: roll_no,
    std: std,
  };

  const newStudent = Student.create(data);
  if (!newStudent) {
    return res.status(500).send({ message: "Unable to save student data" });
  }

  res.send("data save Successfully..");
  // console.log(data);
};

//-----PUT Method----
const editStudentById = async (req, res) => {
  try {
    const id = Number(req.params.roll_no);
    console.log(id);

    const { student_name, std,roll_no } = req.body;

    const prodIndex = await Student.findOneAndUpdate(
      { roll_no: id },
      {
        student_name: student_name,
        std: std,
      }
    );

    if (!prodIndex) {
      return res.status(404).send({ message: "Product not found" });
    }
    res.send({
      message: "Student data updated successfully",
    });
  } catch (error) {
    return res.status(500).send({ message: "Unable to update student data" });
  }
};

//-----DELETE Method----
const deleteStudentById = async (req, res) => {
  try {
    const id = Number(req.params.roll_no);
    console.log(id);

    const filter_student = await Student.findOneAndDelete(id);
     res.send({
      message: "Product deleted successfully",
    });

    if (!filter_student) {
      return res.status(404).send({ message: "Product not found" });
    }
  } catch (error) {
    return res.status(500).send({ message: `Unable to delete student data ${error}` });
  }
};

module.exports = {
  getStudent,
  getById,
  postStudent,
  editStudentById,
  deleteStudentById,
};
