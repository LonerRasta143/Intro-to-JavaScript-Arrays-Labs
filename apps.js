// console.log("Everything is working")

//Excercise 1
const foods = [];
//Excercise 2
foods.push("Pizza", "Cheeseburger") 
//Excercise 3
foods.unshift("Taco")
//Excercise 4
const favFood= foods[0]
//Excercise 5
foods.splice(2,0, "Tofu")
//Excercise 6
foods.splice(1,1, "Sushi", "cupcake")
//Excercise 7 
const yummy= foods.slice(1,3)
//Excercise 8
foods.indexOf(foods)
const soyIdx= foods[3]
//Excercise 9
let allFoods= foods.join("--->")
//Excercise 10
const hasSoup= foods.includes("Soup")


console.log('Exercise 1 result:', foods);
console.log('Exercise 2 result:', foods);
console.log('Exercise 3 result:', foods);
console.log('Exercise 4 result:', favFood);
console.log('Exercise 5 result:', foods);
console.log('Exercise 6 result:', foods);
console.log('Exercise 7 result:', yummy);
console.log('Exercise 8 result:', soyIdx); 
console.log('Exercise 9 result:', allFoods);
console.log('Exercise 10 result:', hasSoup);


//Excercise 11
const nums= [100, 5, 23, 15, 21, 72, 9, 45, 66, 7, 81, 90];
let odds= [] 
for (const num of nums){
    if (num % 2 !== 0){
        odds.push(num)
    }
}

console.log('Exercise 11 result:', odds);

//Excercise 12

 let fizz= [];
 let buzz= [];
 let fizzbuzz= [];

 for (let num of nums){
    if (num % 3 === 0){
        fizz.push(num);

 }

 if  (num % 5 === 0){
    buzz.push(num);
 }

 if (num % 3 === 0 && num % 5 === 0){
    fizzbuzz.push(num)
 }
 }


console.log('Exercise 12 Results:');
console.log('  fizz:', fizz);
console.log('  buzz:', buzz);
console.log('  fizzbuzz:', fizzbuzz);

// Excercise 13

const numArrays= [
    [100, 5, 23],
    [15, 21, 72, 9],
    [45, 66],
    [7, 81, 90]
];

let numList= numArrays[numArrays.length - 1];

console.log('Exercise 13 result:', numList);

//Excercise 14

let num= numArrays[2][1]
console.log('Exercise 14 result:', num);

// Excercise 15

let total = 0
for (let arr of numArrays) {
for (let num of arr){

total += num;
}

}
console.log('Exercise 15 result:\n', total);