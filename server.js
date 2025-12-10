// import crypto from "crypto";
// import http from "http";

// const port = 3000;

// const server=http.createServer((req, res) => {

//   // res.writeHead(200, {'Content-Type': 'text/plain'});
//   // res.end('Hello World\n');

//   if(req.url === '/'){
//     res.writeHead(200, {'Content-Type': 'text/html'});
//     res.end(`
//       <h1>Welcome to the Signup Page</h1>
//       <form action="/signup" method="POST">
//       <input type="text" name="username" placeholder="Enter Username" required/>
//       <input type="password" name="password" placeholder="Enter Password" required/>
//       <button type="submit">Signup</button>
//       </form>

//       `);
//   }

//   else if(req.url === '/signup' && req.method === 'POST'){
//     const body = '';
//     req.on('data', chunk => {
//       body += chunk.toString();
//     });

//     req.on('end', () => {
//       const parsedBody = new URLSearchParams(body);
//       const username = parsedBody.get('username');
//       const password = parsedBody.get('password');
//       res.writeHead(200, {'Content-Type': 'text/plain'});
//       let data = crypto.createHash('sha256').update(password).digest('hex')
//       console.log(data);
//       res.end(`${username} signed up successfully! with password: ${data}\n`);
//   });

// }
// else{
//     res.writeHead(404, {'Content-Type': 'text/plain'});
//     res.end('404 Not Found\n');
//   }
// });

// server.listen(port, ()=>{
//   console.log(`Server running at http://localhost:${port}/`);
// })

//  Exprees....

// import e from "express";
// import path from "path";
// import cors from "cors";
// const app = e();

// app.use(e.json());
// app.use(cors());
// app.use(e.static(path.join("Backend", "HTML")));

// const product = [];
// let id = 1;

// //-----GET Method----

// app.get("/", (req, res) => {
//   res.json({ message: "This is product API", products: product });
// });

// app.get("/:id", (req, res) => {
//   const id = Number(req.params.id);

//   const prod = product.find((p) => p.id === id);

//   console.log(id);
//   console.log(prod);

//   if (!prod) {
//     return res.status(404).send({ message: "No prduct found" });
//   }

//   res.send({ message: "This is detail of product", product: prod });
// });


// //-----POST Method-----
// app.post("/", (req, res) => {
//   const { student_name, roll_no, std } = req.body;

//   if (!student_name || !roll_no || !std) {
//     return res.status(400).send({ message: "Please enter all details" });
//   }
//   const data = {
//     id: id++,
//     name: student_name,
//     roll_no: roll_no,
//     std: std,
//   };

//   product.push(data);
//   res.send("data save Successfully..");
//   console.log(data);
// });


// //-----PUT Method----
// app.put("/:id", (req, res) => {
//   // console.log((req.body.name));

//   const id = Number(req.params.id);

//   const {student_name,std } = req.body;

//   const prodIndex = product.findIndex((p) => p.id === id);

//   if (prodIndex === -1) {
//     return res.status(404).send({ message: "Product not found" });
//   }

//   product[prodIndex].name = student_name;
//   product[prodIndex].std = std;
//   res.send({
//     message: "Product updated successfully",
//     product: product[prodIndex],
//   });
// });

// //-----DELETE Method----
// app.delete("/:id", (req, res) => {
//   // console.log((req.body.name));

//   const id = Number(req.params.id);
//   console.log(id);
  

//   const prodIndex = product.findIndex((p) => p.id === id);
//   console.log(prodIndex);
  

//   if (prodIndex === -1) {
//     return res.status(404).send({ message: "Product not found" });
//   }
//   const filter_product = product.filter((p) => p.id !== id);
//   res.send({
//     message: "Product deleted successfully",
//     product: filter_product,
//   });
// });

// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });





//            ----------------------------------------------------------------------
// const express = require("express");
// const app = express();
// app.use(express.json());

// //cors
// const cors = require("cors");
// app.use(cors());
// //dotenv
// const dotenv = require("dotenv");
// dotenv.config();
// //port
// const PORT = process.env.PORT ||3000 ;

// //db
// const connectDB = require("./config/db");
// connectDB();

// const studentRoute = require("./Routes/StudentRoute");
// const userRoute = require("./Routes/UserRoute");

// // For Student Route
// app.use("/students", studentRoute);
// app.use("/user", userRoute);

// app.listen(PORT, () => {
//   console.log("Server running on port "+PORT);
// });


// ---------------------------------------------------------------
//server.js


const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
app.use(cors());
app.use(express.json());

// Store { userId: socketId }
let onlineUsers = {};

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);
  // Store userId with socketId
  socket.on("addUser", (userId) => {
    onlineUsers[userId] = socket.id;
    console.log("Online users:", onlineUsers);
  });

  // PRIVATE MESSAGE
  socket.on("sendMessage", ({ senderId, receiverId, message }) => {
    const receiverSocket = onlineUsers[receiverId];

    if (receiverSocket) {
      io.to(receiverSocket).emit("receiveMessage", {
        senderId,
        message,
        time: new Date(),
      });
    }
  });

  // Remove user on disconnect
  socket.on("disconnect", () => {
    for (let id in onlineUsers) {
      if (onlineUsers[id] === socket.id) {
        delete onlineUsers[id];
      }
    }
    console.log("User disconnected");
  });
});
app.get("/", (req, res) => {
  res.send("Private Chat Server Running");
});

server.listen(5000, () => console.log("Server running on port 5000"));