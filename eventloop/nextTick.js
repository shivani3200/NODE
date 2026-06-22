
console.log("start");

process.nextTick(()=>{
    console.log("nextTick 1");
})

process.nextTick(()=>{
    console.log("nextTick 2");
})
process.nextTick(()=>{
    console.log("nextTick 3");
})
process.nextTick(()=>{
    console.log("nextTick 4");
})

console.log("end")


function getInfo(id, callback){
    if(!id){
        process.nextTick(()=>{
            callback(new Error("invalid user id"));
        })
        return;
    }

    console.log("user id", id);
}

getInfo(null, err=>{
    console.log(err);
})
getInfo(12, err=>{
    console.log(err);
})
getInfo(null, err=>{
    console.log(err);
})