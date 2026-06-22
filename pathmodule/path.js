const path = require('node:path');

// console.log("dirname",__dirname);

// console.log("filename",__filename);

// console.log(path)


// console.log(__dirname+"data.text");

//join
// console.log(path.join(__dirname,"data.text"));
// console.log(path.join('src','components','useEffect.jsx'));

//resolve

// console.log(path.resolve(__dirname,"data.text"));
// console.log(path.resolve('src','components','useEffect.jsx'));

//basename

// console.log(path.basename('user/data.txt'));
// console.log(__filename);
// console.log(path.basename(__filename));
// console.log(path.basename(__filename,".js"))


//dirname()
// console.log(path.dirname('user/admin/product/data.txt'));
// console.log(__dirname);
// console.log(path.dirname(__filename));

//extname
// console.log(path.extname("data.txt"));
// console.log(path.extname("user/data.js"));
// console.log(path.extname("data"));
// console.log("hi")

//parse
console.log(path.parse("user/products/data.json"));
// {
//   root: '',
//   dir: 'user/products',
//   base: 'data.json',
//   ext: '.json',
//   name: 'data'
// }

//format
// console.log(path.format({
//   root: '',
//   dir: 'user/products',
//   base: 'data.json',
//   ext: '.json',
//   name: 'data'
// }))


//isAbsolute

console.log(path.isAbsolute(__filename));
console.log(path.isAbsolute("\\user\\uesr.txt"));
console.log(path.isAbsolute("./path.js"));
console.log(path.isAbsolute('C:\\Users\\sange\\OneDrive\\Desktop\\JSP_NODE\\pathmodule\\path.js'))
console.log("hii\nhii");