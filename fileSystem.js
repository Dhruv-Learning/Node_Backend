// const fs= require('fs');
const os= require('os');

// fs.writeFileSync;
// fs.appendFileSync;
// fs.unlinkSync;
// fs.readdirSync;
// fs.statSync;
// fs.mkdirSync;
// fs.rmdirSync;
// fs.existsSync;
// fs.renameSync;
// fs.createReadStream;
// fs.createWriteStream;


// fs.writeFileSync('notes.txt', 'This is my very first note');
// const data= fs.readFileSync('notes.txt', 'utf-8');
// console.log(data);
// fs.appendFileSync('notes.txt', '\nAppending a new line to the file.');


// fs.unlink('notes2.txt', (err)=>{
//     if(err) console.log("Error");
//     ;
//     console.log('File deleted successfully');
// });
// fs.readFile('notes2.txt', 'utf-8', (err, data)=>{
//     if(err)  console.log("Error");
//     console.log(data);
// });

// fs.rename('notes.txt','notebook.txt',(err)=>{
//   if(err) console.log("error found during rename the file");
//   console.log('File renamed successfully');
// })


// fs.appendFile('norebook.txt', '\n Appending a new line to the file asynchronously.',(err)=>{
//   if(err) console.log("Error found during appending the file");
//   console.log('File appended successfully');
// })

// fs.readFile('notebook.txt', 'utf-8' , (err, data)=>{
//   if(err) console.log("Error found during reading the file");
//   console.log(data);
// })

// fs.rmdir('myDirectory',(err)=>{
//   if(err){
//     console.log("Error found during removing the directory");
//     return;
//   } 
//   console.log('Directory removed successfully');
// });

// fs.mkdir('myDirectory',(err)=>{
//   if(err) console.log("Error found during creating the directory");
//   console.log('Directory created successfully');
// });

// fs.readdir('myDirectory',(err, files)=>{
//   if(err) {
//     console.log("Error found during reading the directory");
//     return;
//   }
//   console.log('Files in directory:', files);
// });

// fs.copyFile('notebook.txt', 'myDirectory/copiedNotebook.txt', (err)=>{
//   if(err) {
//     console.log("Error found during copying the file");
//     return;
//   }
//   console.log('File copied successfully');
// });

// fs.stat('myDirectory',(err, stats)=>{
//   if(err) {
//     console.log("Error found during getting stats of the directory");
//     return;
//   }
//   console.log('Stats of directory:', stats);
// });

// fs.stat('c:\Users\dell\Desktop\Brick-Breaker',(err, stats)=>{
//   if(err) {
//     console.log("Error found during getting stats of the file");
//     return;
//   } 
//   console.log('Stats of file:', stats);
// });



// os.hostname();
// os.type();
// os.platform();
// os.arch();
// os.uptime();
// os.userInfo();
// os.cpus();
// os.freemem();
// os.totalmem();
// os.homedir();
// os.tmpdir();
// os.totalmem();

console.log(os.hostname());
console.log(os.uptime());
console.log(os.type());
console.log(os.type());
console.log(os.platform());
console.log(os.arch());
console.log(os.userInfo());
console.log(os.cpus());
console.log(os.freemem());
console.log(os.totalmem());
console.log(os.homedir());
console.log(os.tmpdir());
