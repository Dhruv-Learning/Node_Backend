const path = require('path');
const p ='Users/dell/Desktop/NodeJs/Backend/path.js';
const dir = "/home/user/dir";

console.log("Join method", path.join(__dirname, 'test', 'hello', 'world', 'file.txt'));
 // returns '/current/module/directory/test/hello/world/file.txt'
console.log(path.basename(p));
; // returns 'file.txt'

path.__dirname; // returns the directory name of the current module
path.extname('file.txt'); // returns '.txt'

path.parse('/home/user/dir/file.txt');
// returns {
//   root: '/',

path.resolve('file.txt'); // returns the absolute path to 'file.txt'
path.relative('/home/user/dir', '/home/user/dir/file.txt'); // returns 'file.txt'
path.isAbsolute('/home/user/dir'); // returns true
path.normalize('/home/user/dir//file.txt'); // returns '/home/user/dir/file.txt'
path.format({
  dir: '/home/user/dir',
  base: 'file.txt'
}); // returns '/home/user/dir/file.txt'      
console.log(path.dirname(p));
console.log(path.join(dir,p));
console.log(path.basename(p));
console.log(path.parse(p));
console.log(path.format({
  root: '',
  dir: 'Users/dell/Desktop/NodeJs/Backend',
  base: 'path.js',
  ext: '.js',
  name: 'path'
}));

console.log(path.isAbsolute(p));
console.log(path.resolve(p));
console.log(path.normalize(p));






// returns 'Users/dell/Desktop/NodeJs/Backend'