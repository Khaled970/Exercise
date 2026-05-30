// 1. Color
enum Color {
    Red = "Red",
    Green = "Green",
    Blue = "Blue"
}

const showColor = (color: Color) => {
    console.log("You chose:", color);
};

showColor(Color.Blue);


// 2. PizzaSize
enum PizzaSize {
    Small = "Small",
    Medium = "Medium",
    Large = "Large"
}

const orderPizza = (size: PizzaSize) => {
    console.log(`You ordered a ${size} pizza.`);
};

orderPizza(PizzaSize.Small);


// 3. Role
enum Role {
    Admin = "Admin",
    User = "User",
    Guest = "Guest"
}

const printRole = (check: Role) => {
    if (check === Role.Admin) {
        console.log("You have full access.");
    } else if (check === Role.User) {
        console.log("You have limited access.");
    } else {
        console.log("You have guest access.");
    }
};

printRole(Role.Admin);
printRole(Role.User);
printRole(Role.Guest);