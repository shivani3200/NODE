const fs = require('node:fs');


//first way - sync

// const data = fs.readFileSync('./notes.txt');
// console.log(data.toString())


// const data = fs.readFileSync('./notes.txt',{encoding:"utf-8"});
// console.log(data)


//2nd way - async

// const data = fs.readFile('./notes.txt',"utf-8",(err,data)=>{
//     if(err){
//         console.log("wrong file path");
//         return;
//     }
//     console.log(data)
// });


//3rd way - Promises

const fs = require("node:fs").promises