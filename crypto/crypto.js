const crypto = require("node:crypto");


//sync (password,salt,iteration,keylen,digest)
const value = crypto.pbkdf2Sync("Ram@123","qwerty",100000,10,"sha512");
console.log(value.toString("hex"));



//async (password,salt,iteration,keylen,digest,callback function)
crypto.pbkdf2("Ram@123", "qwerty",100000,10,"sha256",(err,key)=>{
    console.log(key.toString("hex"))
})