const User = require('../Model/UserModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// SignUp Functionality
const signup = async (req, res) => {

  console.log("hellooo");
  

  const { username, password, email } = req.body;
  console.log(username,password,email);
  

  if (!username) {
      return res.status(400).json({ message: 'Username are required' });
  }
  try{ 

    const existingUser = await User.findOne( { username } );
    if(existingUser){
      return res.status(409).json({ message: 'Username already exists' });
    }

     const hashPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      username,
      password: hashPassword,
      email
    });
    await newUser.save();
    res.status(201).json({ message: 'User registered successfully' });

  }
  catch(error){
    res.status(500).json({ message: `Error registering user: ${error}` });
  }
}



// Login Functionality
const login = async (req,res)=>{

  const { username, password } = req.body;
  
  if(!username || !password){
    return res.status(400).json({ message: 'Username and password are required' });
  }
  try{
    const user = await User.findOne({ username });
    console.log(user);
    
    if(!user){
      return res.status(404).json({ message: 'User not found' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if(!isPasswordValid){
      return res.status(401).json({ message: 'Invalid password' });
    }
    const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JSON_SECRET_KEY,
      { expiresIn: '1h' }
    );
    res.status(200).json({message:"Login successful", token, userId: user._id });

  }
  catch(error){
res.status(500).json({ message: `Error during login: ${error}` });
  }
}



// Profile update and other functionalities can be added here

const Profile = (req,res)=>{
  
  res.send({message:"Profile updated successfully", User:req.user});
}
module.exports = { signup, login , Profile};