const express = require("express");
const router = express.Router();

const {getStudent,
  getById,
  postStudent,
  editStudentById,
  deleteStudentById} = require("../Controller/StudentController");


router.get("/", getStudent);
router.get("/:roll_no", getById);
router.post("/", postStudent);
router.put("/:roll_no", editStudentById);
router.delete("/:roll_no", deleteStudentById); 

module.exports = router;