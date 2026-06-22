const os = require("os");
console.log("platform",os.platform());
console.log("arch", os.arch());
console.log("hostname", os.hostname());
console.log("type",os.type())
console.log("release",os.release());
console.log("cpus", os.cpus());
console.log("totalmem",os.totalmem());
console.log("freemem",os.freemem());
console.log("uptime",os.uptime());
console.log("userinfo", os.userInfo());
console.log("homedir",os.homedir());
console.log("tmpdir",os.tmpdir());
console.log("networkInterfaces", os.networkInterfaces());