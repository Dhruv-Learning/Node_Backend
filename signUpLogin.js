import http from 'http'
import fs from 'fs'
import path from 'path'
import crypto from 'crypto'

// const http = require("http");
// const crypto = require("crypto");
// const path = require("path");
// const fs = require("fs");

const users = {};

const hashpassword = (password) => {
  return crypto.createHash("sha256").update(password).digest("hex");
};

const getData = (req) => {
  return new Promise((resolve) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => resolve(JSON.parse(body)));
  });
};

const HTMLPages = (res, filename) => {
  const filePath = path.join("HTML", filename);
  console.log(filePath);
  
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500);
      return res.end("Internal Server Error!");
    }
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(data);
  });
};

const server = http.createServer(async (req, res) => {
  // Serve pages
  if (req.method === "GET" && req.url === "/") return HTMLPages(res, "index.html");
  if (req.method === "GET" && req.url === "/Backend/HTML/signUp.html") return HTMLPages(res, "signUp.html");
  if (req.method === "GET" && req.url === "/Backend/HTML/login.html") return HTMLPages(res, "login.html");

  // Sign Up
  if (req.method === "POST" && req.url === "/signup") {
    const { username, password } = await getData(req);

    if (users[username]) {
      res.writeHead(400);
      return res.end("<h2>User already exists.</h2>");
    }

    users[username] = hashpassword(password);
    return res.end("<h2>Signup successful!</h2><a href='/Backend/HTML/login.html'>Go to Login</a>");
  }

  // Login
  if (req.method === "POST" && req.url === "/login") {
    const { username, password } = await getData(req);

    if (!users[username]) {
      res.writeHead(400);
      return res.end("<h2>User does not exist.</h2>");
    }

    if (users[username] !== hashpassword(password)) {
      res.writeHead(401);
      return res.end("<h2>Incorrect password.</h2>");
    }

    return res.end(`<h2>Welcome ${username}! Login successful.</h2>`);
  }

  // Unknown route
  res.writeHead(404);
  res.end("Page Not Found");
});

// Start Server
server.listen(3000, () => console.log("Server running at http://localhost:3000"));