"use strict";
const showID = (print) => {
    console.log("Your ID is " + print);
};
showID("Khalid" + " " + 888);
const eatFruits = (print) => {
    console.log("You ate an " + print);
};
eatFruits("apple");
eatFruits("orange");
const printResult = (print) => {
    if (print) {
        console.log("PASS");
    }
    else {
        console.log("FAIL");
    }
    ;
};
printResult(true); //PASS
//printResult(false); //FAIL
