const fs = require("node:fs");

console.log(
    "we can not predict whether timer or io will execute first, if we have any blocking code then first blocking code will run then timer then io",
);
fs.readFile(__filename, "utf-8", () => {
    console.log("i/0 queue");
});

setTimeout(() => {
    console.log("timer");
}, 0);

process.nextTick(()=>{
    console.log("nexttick")
})
Promise.resolve().then(()=>{
    console.log("promise")
})
for (i = 0; i < 100000; i++) { }
