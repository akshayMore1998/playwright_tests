

function fetchData(callback){
    //fetch data from server 
    setTimeout(()=>{
        console.log("Data Fetched")
        const data="Sample fetch Data from server"
         callback(data)
    },2000)
   
    
}

function processData(data){
    console.log("processing data :",data)
}
function modifyData(data){
    console.log("processing modifying data :",data)
}

fetchData(processData);
fetchData(modifyData);