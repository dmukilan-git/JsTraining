console.log("Hello Everyone!")

let x=100
console.log(x)
x="Mukilan";
console.log(x);

// const for immutable data
const fname = "Mukilan";
console.log(fname);
//
let  arr1 = [1,2,3,4,5]
let arr2 = [6,7,8,9,10]
console.log(arr1)
arr1.push(6)
console.log(arr1)
let Total=arr1.concat(arr2)
console.log(Total)
//
let first=[1,2,3,4,5];
console.log(first);
console.log(first[4]);
console.log(first.length);
console.log(first.sort());
console.log(first[-1]);
console.log(first.at(-1));
let second=[10,20,30,40,50];
let third=[100,200,300,400,500];
let final=first.concat(second,third);
console.log(final);

//Array Slice
let fruits = ["Banana", "Orange", "Lemon", "Apple", "Mango"];
let citrus = fruits.slice(1, 4);
console.log(citrus); // ["Orange", "Lemon", "Apple"] 
console.log(fruits.slice(3, 5)); // ["Banana", "Orange", "Lemon", "Apple", "Mango"]
console.log(fruits.slice(-5)); // ["Lemon", "Apple", "Mango"]
