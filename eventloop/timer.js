setTimeout(()=>{
    console.log("timer")
})

Promise.resolve().then(()=>{
    console.log("promise")
})

process.nextTick(()=>{
    console.log("nextTick");
})

console.log("start");
console.log("end")