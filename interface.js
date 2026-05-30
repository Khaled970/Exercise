"use strict";
// interfaces
const describeBook = (book) => {
    console.log(`The book ${book.title} has ${book.pages} pages.`);
};
describeBook({
    title: "GAME OF THRONES",
    pages: 551
});
const printTeacherInfo = (teacher) => {
    console.log(`The teacher name is: ${teacher.name}. ` +
        `His ID: ${teacher.id}. ` +
        `Email ID: ${teacher.email}. ` +
        `Subject he teaches: ${teacher.subject}`);
};
printTeacherInfo({
    name: "Khalil",
    id: 97,
    email: "khalilmaleki97@gmail.com",
    subject: "Maths and Science"
});
const printCar = (car) => {
    console.log(`The Car brand: ${car.brand} and Model Year: ${car.year}`);
};
printCar({
    brand: "Polestar",
    year: 2023
});
