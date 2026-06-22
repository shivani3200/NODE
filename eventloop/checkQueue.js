// const fs = require("node:fs");

// fs.readFile(__filename, "utf-8", () => {
//   console.log("i/0 queue-1");
// });


// fs.readFile(__filename, "utf-8", () => {
//   console.log("i/0 queue-2");

//   setImmediate(() => {
//     console.log("check queue inside i/o-2");
//   });

//   Promise.resolve().then(() => {
//     console.log("promise inside i/o-2");
//   });
// });


// setImmediate(() => {
//   console.log("check queue -1");
//   setTimeout(() => {
//     console.log("nested timer in check-1");
//   }, 0);
// });

// setImmediate(() => {
//   console.log("check queue-2");
// });
// setImmediate(() => {
//   console.log("check queue-3");
//   Promise.resolve().then(()=>{
//     console.log("promise inside check-3")
//   })
//   process.nextTick(()=>{
//     console.log("nexttick indide check-3")
//   })
  
// });
// setImmediate(() => {
//   console.log("check queue-4");
  
// });

// setTimeout(() => {
//   console.log("timer");
// }, 0);

// process.nextTick(() => {
//   console.log("nexttick outside");
// });
// Promise.resolve().then(() => {
//   console.log("promise outside");
// });
// for (i = 0; i < 100000; i++) {}

const fs = require("node:fs");

fs.readFile(__dirname,"utf-8",()=>{
    console.log("file content i/o");
})

Promise.resolve().then(()=>{
    console.log("promise")
})
process.nextTick(()=>{
    console.log("nexttick")
})
setImmediate(()=>{
    console.log("check queue");
})

setTimeout(()=>{
    console.log("timer queue")
},0)

for(let i = 0; i< 1000000000 ;i++){}