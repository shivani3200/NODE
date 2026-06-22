

// non common APIs , these will throw reference error
console.log(__dirname);//error in client side
console.log(__filename);//error in client side
console.log(innerHeight);//error in server side
console.log(innerWidth)//error in server side
alert("hi alert will not work in server side")//error in server side


//Common APIs, will work in both the sides

setTimeout(()=>{
    console.log("timeout")
},1000)

setInterval(()=>{
    console.log("interval")
},1000)

fetch("http://fakestoreapi.com/products")
.then(data =>{
    data.json().
    then(result => console.log(result))
})

