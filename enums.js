"use strict";
// 1. Color
var Color;
(function (Color) {
    Color["Red"] = "Red";
    Color["Green"] = "Green";
    Color["Blue"] = "Blue";
})(Color || (Color = {}));
const showColor = (color) => {
    console.log("You chose:", color);
};
showColor(Color.Blue);
// 2. PizzaSize
var PizzaSize;
(function (PizzaSize) {
    PizzaSize["Small"] = "Small";
    PizzaSize["Medium"] = "Medium";
    PizzaSize["Large"] = "Large";
})(PizzaSize || (PizzaSize = {}));
const orderPizza = (size) => {
    console.log(`You ordered a ${size} pizza.`);
};
orderPizza(PizzaSize.Small);
// 3. Role
var Role;
(function (Role) {
    Role["Admin"] = "Admin";
    Role["User"] = "User";
    Role["Guest"] = "Guest";
})(Role || (Role = {}));
const printRole = (check) => {
    if (check === Role.Admin) {
        console.log("You have full access.");
    }
    else if (check === Role.User) {
        console.log("You have limited access.");
    }
    else {
        console.log("You have guest access.");
    }
};
printRole(Role.Admin);
printRole(Role.User);
printRole(Role.Guest);
