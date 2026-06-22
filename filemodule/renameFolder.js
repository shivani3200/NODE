// const fs = require("node:fs");

const { error } = require("node:console");

// fs.renameSync('./src3/promise',"./src3/rename");

// fs.rename('./src3/promise1',"./src3/rename1",()=>{});


const fs = require("node:fs").promises;

fs.rename('./src3/promise2','./src3/rename2').then(()=>{}).catch(error=>{
    console.log(error)
})