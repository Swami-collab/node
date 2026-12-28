//Asynchronous  a operation eppudu perform avutundo cheppalem
const fs=require('fs')
fs.writeFile("test1.txt","Hello world sabaku namaskaram",(error,data)=>{
    console.log("writing completed")
})

fs.readFile("text1.txt",'utf8',(error,data)=>{
    console.log("reading completed")
    console.log(data)
})

fs.readFile("text1.txt",'utf8',(error,data)=>{
    console.log("2nd time reading completed")
    console.log(data)
})

console.log("all done")