"use strict";
// Generics ( <T> means reusable placeholder ) 
// 1.
const wrapInArray = (input) => {
    return [input];
};
console.log(wrapInArray("cat"));
// console.log(wrapInArray(5));
// 2.
const firstItem = (array) => {
    return array[0];
};
console.log(firstItem([2, 3, 4]));
// console.log(firstItem(["a","b","c"]));
// 3.
const swap = (input1, input2) => {
    return [input2, input1];
};
console.log(swap("Hello", "World!"));
console.log(swap("Good", "Morning!"));
