// interfaces

// 1. Book Interface
interface Book {
    title: string;
    pages: number;
}

const describeBook = (book: Book) => {
    console.log(`The book ${book.title} has ${book.pages} pages.`);
}

describeBook({
    title: "GAME OF THRONES",
    pages: 551
});


// 2. Create two interfaces

interface Teacher {
    name: string;
    subject: string;
}

interface Employee {
    id: number;
    email: string;
}

type SchoolTeacher = Teacher & Employee;

const printTeacherInfo = (teacher: SchoolTeacher) => {
    console.log(
        `The teacher name is: ${teacher.name}. ` +
        `His ID: ${teacher.id}. ` +
        `Email ID: ${teacher.email}. ` +
        `Subject he teaches: ${teacher.subject}`
    );
};

printTeacherInfo({
    name: "Khalil",
    id: 97,
    email: "khalilmaleki97@gmail.com",
    subject: "Maths and Science"
});


// 3. Car Interface
interface Car {
    brand: string;
    year: number;
}

const printCar = (car: Car) => {
    console.log(`The Car brand: ${car.brand} and Model Year: ${car.year}`);
}

printCar({
    brand: "Polestar",
    year: 2023
});