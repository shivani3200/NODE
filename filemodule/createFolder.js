// const fs = require("node:fs");

// fs.mkdirSync("./src1");
// console.log("src1 folder is created");


// fs.mkdir("./src2",()=>{
// console.log("src1 folder is created");
// })

// const fs = require("node:fs").promises;
// fs.mkdir('./src3/promise').then(()=>{
//     console.log('src3 folder created via promise');
// }).catch(err=>{
//     console.log(err)
// })

const fs = require("node:fs").promises;
fs.mkdir('./src3/promise1').then(()=>{
    console.log('src3 folder created via promise');
}).catch(err=>{
    console.log(err)
})
fs.mkdir('./src3/promise2').then(()=>{
    console.log('src3 folder created via promise');
}).catch(err=>{
    console.log(err)
})