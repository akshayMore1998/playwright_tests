const { resolve } = require("node:dns")


function fetchData(callback){
    //fetch data from server    //resolve ,pending,rekected 
  return new Promise((resolve)=>{
      setTimeout(()=>{
        console.log("Data Fetched")
        const data="Sample fetch Data from server"
         resolve(data)
    },2000)
  })
   
    
}

function processData(data){
    console.log("processing process data :",data)
}
function modifyData(data){
    console.log("processing modifying data :",data)
}


fetchData().then(function(data)
{
    processData(data)
    modifyData(data)
})


const dataa=await fetchData()
console.log("await data "+dataa)