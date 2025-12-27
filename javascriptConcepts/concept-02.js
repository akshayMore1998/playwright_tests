//var is functioned scope and global scope and can be redclaired and updated 

function varExample(){
    var x=1;
    if(true){
        var x=2;
        console.log(x);
    }
    console.log(x)
}



//let is a blocked scope and can be updated but not redclared within the same scope 
function letExample(){
    let x=1;

    if(true){
        let x=2;
        console.log("Inside method "+x)
    }
    console.log("Outside method "+x);
}
letExample()