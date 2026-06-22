const fs = require("node:fs"); //getting the file

console.log("sync way to read file")
const syncData = fs.readFileSync("./data.json","utf-8")
console.log(syncData)


console.log("async way to handle read file, recommended")
fs.readFile("./data.json","utf-8", (err,data)=>{
    if(err) throw err;
    console.log(data)
})