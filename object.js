let obj = {
    name : "Chetan",
    age  : 23,
    city : "Pune"
    
}
obj.mail = "chetanchavan50@gmail.com"
console.log(obj.name)
console.log(obj.age)
console.log(obj.city);
console.log(obj.mail);


// destructuring in array 
let arr = [100,200,300,400];


// trational method in es5
// let one = arr[0];
// let two = arr[1];
// let three = arr[2];
// let four = arr[3];

// destructuring in es6 
let [one,two,three,four,five=500]=arr;


let person = {
    name : "chetan",
    age :25
}

let{name:myName, place="mumbai"} = person;
console.log(myName,place);


//spread operator

let arr1 =  [2,4,6];
let a = [1,2,2];
let arr2  = arr1;
let arr3 = [...arr1, ...a];
arr1[0] =100;
console.log(arr1);
console.log(arr2);
 console.log(arr3);

 // rest operator 

 function sum (...numbers){
    let sum = 0; 
    for(let i = 0 ;i<numbers.length ; i++ ){
        sum +=arr[i];
    } 

    return sum; 

}

console.log(sum);


// 
let [first, ...rest] = [1,2,3,4];
console.log(first);
console.log(rest);


// 
// let user = {name : "alice" ,age : 24 ,city: "Mumbai"};
// let {name, ...rest }  =user;
// console.log(name);
// console.log(rest);

