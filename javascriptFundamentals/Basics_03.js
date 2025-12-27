var marks = Array(6)

var marks=new Array(20,30,40,20,50,60)


var marks=[10,20,30,40,50,60]

console.log(marks[3])

marks[3]=100;

console.log(marks)

console.log(marks.length)

marks.push(88)
console.log(marks)
marks.pop()
console.log(marks)
marks.unshift(1)
console.log(marks)
marks.shift()
console.log(marks)

console.log(marks.indexOf(100))

console.log(marks.includes(110))

const ab=marks.slice(2,4)
console.log(ab)

var sum=0;
for(let i=0;i<marks.length;i++){
    console.log(marks[i])
    sum=sum+marks[i]
}
console.log(sum)


///reduce filter and map 
let total=marks.reduce((sum,totalMarks)=>sum+totalMarks,0)
console.log(total)

var scores=[20,21,23,24,25,50];

let abcd=scores.reduce((result,num)=>{
    if(num%2===0){
        result.push(num);
    }
    return result;
},[])
console.log(abcd)


const x=[10,20,30,11,22,23]
const z=x.filter(num=>num%2==0)
console.log(z)



const a=[0,1,2,3,4,5];
const u=a.map(x=>x*5)
console.log(u)

const summ=u.reduce((sum,val)=>sum=sum+val,0)
console.log(summ)

console.log("---------")

let fruits=["banana", "mango","chicku","kela"]
fruits.sort();
console.log(fruits)

let xx=[11,1,3,45,99,101,22,45,67]
xx.sort()
console.log(xx)

xx.sort(function(a,b){
    return a-b
})
const yy=xx.sort((a,b)=>a-b)
console.log(yy)
console.log(fruits.reverse())
console.log(yy.reverse())
