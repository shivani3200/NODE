// const fs = require("node:fs");

// fs.rmdirSync('./src3/rename1');

// fs.rmdir('./src3/rename2',()=>{});


const fs = require("node:fs").promises;

fs.rmdir('./src3/rename').then(()=>{}).catch(()=>{});
