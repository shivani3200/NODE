const fs = require("node:fs");

const data = fs.createReadStream(__dirname, "utf-8");

data.on("close", () => {
  console.log("close event / close queue");
});

// data.close();


fs.readFile(__dirname, "utf-8", () => {
  console.log("file content i/o");
data.close();

});

Promise.resolve().then(() => {
  console.log("promise");
});
process.nextTick(() => {
  console.log("nexttick");
});
setImmediate(() => {
  console.log("check queue");
});

setTimeout(() => {
  console.log("timer queue");
}, 0);

for (let i = 0; i < 1000000000; i++) {}
