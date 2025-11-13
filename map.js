let m1 = new Map();
m1.set("name" , "Raj");
m1.set("age" ,26);
m1.set("place" , "Pune");
console.log(m1);
console.log(m1.get("age"))
console.log(m1.has("email"));//false
console.log(m1.has("place"));//true



// for travesing 
for(let [key , value]of m1){
    console.log(key,value);

}

m1.forEach((value,key)=> {
    console.log(key,value);

});

let n = "chet";
let rev =n.split("")
//console.log(n.split(""));
console.log(rev.join(" "))

let user = {
    name : "Harsh",
    age  : 23,
city:"pune"
}
let x = JSON.stringify(user);
console.log(x);

let y = JSON.parse(x);
console.log(y);