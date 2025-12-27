
const fruits=["apple","banana","pinaple","mango"]

console.log("printing an element of fruits :-"+fruits)
//access elements by index 

console.log(fruits[0])
console.log(fruits[3])

//add element at the end of array 
fruits.push("chiku");
console.log("printing an element of fruits { --Push--} :- "+fruits)

//remove the last element from an arrays 
const removedElement=fruits.pop()
console.log("removed element :-"+removedElement)
console.log("printing an element of fruits { --POP--} :- "+fruits)

//add the element at the beginiing of the arrau 
fruits.unshift("Akshay");
console.log("printing an element of fruits { --UNSHIFT--} :- "+fruits)


//remove forst element from the array 
const shiftElement=fruits.shift()
console.log("Removed firsts element using shift :-"+shiftElement)


//find an index of an element 
const index=fruits.indexOf("mango")
console.log("Index of mango  :-"+index)

//remove an element by index 
//
console.log("printing an element of fruits befor using {---splice---}:- "+fruits)
const removedFruit=fruits.splice(1,2);
console.log("Removed element using splice index method :-"+removedFruit)
console.log("printing an element of fruits after using {---splice---}:- "+fruits)


fruits.forEach((fruits,index)=>{
    console.log(`${index}`+"  "+`${fruits}`)
})


const numbers=[2,4,6,8,10]

numbers.forEach((index,numbers)=>{
    console.log(`${index}`+" "+`${numbers}`)
})