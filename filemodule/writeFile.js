// const fs = require("node:fs");


// fs.writeFileSync('./output.txt', "output.txt file will be created, and it can be overwritten if we change this file from here");
// console.log("file is written")


// fs.writeFile('./output.txt'," write async",()=>{
//     console.log("file is created")
// })

const fs = require("node:fs").promises;

fs.writeFile('./output.txt',"promise write file").then(()=>{
    console.log('file is created')
}).catch((err)=>{
    console.log("file error")
});












// async function shivani(){
//     console.log("async")
//     await fetch()
// }

// shivani();
// shivani().then((data)=>{
//  console.log(data)
// })

// console.log("end")