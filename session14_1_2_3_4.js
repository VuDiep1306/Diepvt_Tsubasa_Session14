// bai 1
const myObject = {
  name: 'John Doe',
  age: 25,
  job: 'Developer',
};

console.log(`Name: ${myObject.name}`);
console.log(`Age: ${myObject.age}`);
console.log(`Job: ${myObject.job}`);


//bai 2
const car = {
    brand: "Toyota",
    model: "Corolla",
    year: 2020,
};
car.color = "red";
car.year = 2022;
console.log(car);


// Bai 3
const book = {
    title: "JavaScript Basics",
    author: "John Smith",
    page: 200,
};
delete book.page;
console.log(book);

// bai 4
const original = {
    name: "Bob",
    age: 30,
};

const copy = structuredClone(original);
copy.name = "Charlie";

console.log(original);
console.log(copy);