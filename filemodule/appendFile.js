// const fs = require('node:fs');

// fs.appendFileSync('./output.txt',"\n how are you sync?");
// console.log("sync file appended")


// fs.appendFile('./output.txt',"\n i am fine async",()=>{
//     console.log("async file appended");
// })


const fs = require('node:fs').promises;

// fs.appendFile('./output.txt',"\npromise is also good!").then(()=>{
//     console.log("promise appended");
// }).catch((err)=>{
//     console.log("file s emplty null or undefined")
// })

try {
    fs.appendFile('./output.txt',null).then(()=>{
    console.log("promise appended");
}).catch((err)=>{
    console.log("file is emplty null or undefined")
})
} catch (error) {
    console.log("first")
    console.log(error)
}