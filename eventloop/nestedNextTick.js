process.nextTick(()=>{
    console.log("nextTick - 1")
})
process.nextTick(()=>{
    console.log("nextTick - 2");

    process.nextTick(()=>{
    console.log("nextTick - nested")
})
})
process.nextTick(()=>{
    console.log("nextTick - 3")
})