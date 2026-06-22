const mongodb = require("mongodb").MongoClient;

const mongodb_url = "mongodb://localhost:27017";

const { ObjectId}= require("mongodb");

//using then n catch

// mongodb
//   .connect(mongodb_url)
//   .then((client) => {
//     console.log("connected to mongodb server");

//     let db = client.db("JSP");
//     console.log("db is created");

//     db.createCollection("students")
//       .then((collection) => {
//         console.log("collection is created");
//         collection
//           .insertOne({
//             username: "shivani",
//             age: 23,
//           })
//           .then(() => {
//             console.log("data inserted");
//           })
//           .catch((err) => {
//             console.log(err);
//           });
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   })
//   .catch((error) => {
//     console.log(error);
//   });

//async await
async function connectDB() {
  const client = await mongodb.connect(mongodb_url);
  const db = client.db("QSP");

  // let collection = await db.createCollection("students");

  //----------------CREATE-------------------//
  //insert one document
  // await db.collection("students").insertOne({
  //     username:"kumari",
  //     age:28,
  //     skills:['html','css','js','reactjs']
  // })

  //insert many document-array of object
  //   await db.collection("students").insertMany([
  //     {
  //       username: "abhishek",
  //       age: 28,
  //       skills: ["html", "css", "js", "reactjs"],
  //     },
  //     {
  //       username: "bittu",
  //       age: 28,
  //       skills: ["html", "css", "js", "reactjs"],
  //     },
  //     {
  //       username: "cittu",
  //       age: 28,
  //       skills: ["html", "css", "js", "reactjs"],
  //     },
  //     {
  //       username: "dev",
  //       age: 28,
  //       skills: ["html", "css", "js", "reactjs"],
  //     },
  //   ]);
  //   console.log("connect to mongodb server");

  // ----------------------------READ/GET-------------------//
  //find()=>cursors() -> all documents
//   const stu = await db.collection("students").find().toArray();
//   console.log(stu);
//   console.log("connect to mongodb server");


  const stu = await db.collection("students").find({age:{$gt:28}}).toArray();
  console.log(stu);
  console.log("connect to mongodb server");

//findOne() -> one document
  // const stu = await db.collection("students").findOne({_id:new ObjectId('6a362861ebe84548ee124b60')});
  // console.log(stu);
  // console.log("connect to mongodb server");


//UPDATE - one
// const stu  = await db.collection("students").updateOne({
//   _id:new ObjectId("6a362861ebe84548ee124b60")
// },{$set:{age:23}},)

//UPDATE many with cndn
// const stu = await db.collection("students").updateMany({age:{$gt:28}},{$set:{isActive:false}});
// console.log(stu)


//UPDATE many without cndn
// const stu = await db.collection("students").updateMany({},{$set:{isActive:false}});
// console.log(stu)

//DELETE 

const stu = await db.collection("students").deleteOne({_id:new ObjectId("6a362861ebe84548ee124b60")});
console.log(stu)
const stu = await db.collection("students").deleteMany({isActive:false});
console.log(stu)
}

connectDB();
