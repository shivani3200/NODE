console.log("i am module");


// #default export

// //=>function
// import Addition from "./app.mjs"
// console.log(Addition(3,8)); 

// //=>variable
// import name from './app.mjs'
// console.log(name)

// //=>object
// import obj from './app.mjs'
//  const {username,age} = obj;
//  console.log(username,age);


// //=>constructor
// import Parent from "./app.mjs";
// const user1 = new Parent("shivani","laughing");

// console.log(user1)


//#named import

// //=>variable

// import { name,height, isPresent } from "./app.mjs";
// console.log(name,height,isPresent);


//=>object

import { student } from "./app.mjs";
console.log(student)