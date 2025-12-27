//var scope is global declare in global scope is function if declare in fnction 


var a=10;

function add(){
    var a=20;
    console.log(a)
}
add()
console.log(a)

var greet="morning"
function greetF(){
if(1==1){
    var greet="afternnon"
}
}

console.log(greetF())
console.log(greet)


