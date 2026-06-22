const fs = require('node:fs');

const users = JSON.parse(
    fs.readFileSync('./data.json',"utf-8")
)

class Server{
    constructor(data){
        this.users = data;
    }

// get all user
    static getAllUser(){
        return this.users;
    }

// add user
     static addUser(){
    }

//find by id
    static findUserById(id){
        return this.users.find((user)=>{
            user.id === id
        })

    }
 // update user   
    static updateUser(id, newName){
        const user =  this.users.find((user)=>{user.id === id});

    }

//delete user
    static deleteUser(){

    }


}