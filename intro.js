// let prompt = require("prompt-sync")();
// const calculator=(a,b)=>{
// let ope=Number((prompt("Enter 1 for addition, 2 for subtraction, 3 for multiplication, 4 for division: "
// )));
// switch(ope){
//     case 1:
//         return a+b;
//     case 2:
//         return a-b;
//     case 3:
//         return a*b;
//     case 4:
//         return a/b;
//         default:
//             return "Invalid operation selected";
// }   
// }

function add(a,b){
    return a+b;
}



module.exports = {add};
// exports.add = add;
// export default add;