import Crypto from 'crypto';


const passwaord='hello world';
// const hash =Crypto.createHash('sha256').update(passwaord).digest('hex');

const scretKey="mySecretKey";
const hash2 =Crypto.createHmac('sha256', scretKey).update(passwaord).digest('hex');
// console.log(hash);
console.log(hash2);





