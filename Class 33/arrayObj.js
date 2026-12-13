// 1. Print only the names of all students. 
const students = [ 
  { name: "Aman", age: 20 }, 
  { name: "Sara", age: 22 }, 
  { name: "Ravi", age: 19 }, 
  { name: "Nisha", age: 21 }, 
  { name: "Kunal", age: 23 }, 
  { name: "Meera", age: 20 }, 
  { name: "Sahil", age: 18 }, 
  { name: "Tina", age: 22 }, 
  { name: "Arjun", age: 19 }, 
  { name: "Kavya", age: 21 } 
]; 

for (let i = 0; i < students.length; i++) {
    const element = students[i];
    console.log(element.name);
}

// 2. Calculate the total price of all products. 

const products = [ 
  { title: "Laptop", price: 45000 }, 
  { title: "Mouse", price: 800 }, 
  { title: "Keyboard", price: 1200 }, 
  { title: "Monitor", price: 9000 }, 
  { title: "USB Cable", price: 300 }, 
  { title: "Headphones", price: 1500 }, 
  { title: "Charger", price: 700 }, 
  { title: "Webcam", price: 2500 }, 
  { title: "Mic", price: 2800 }, 
  { title: "Speaker", price: 3200 } 
]; 
let totalProduct = 0;

for (let i = 0; i < products.length; i++) {
    const element = products[i].price;
    totalProduct += element
}
console.log(totalProduct);


// 3. Print names of employees whose salary is above 50,000. 
const employees = [ 
  { name: "John", salary: 55000 }, 
  { name: "Maya", salary: 48000 }, 
  { name: "Karan", salary: 65000 }, 
  { name: "Reena", salary: 70000 }, 
  { name: "Dev", salary: 52000 }, 
  { name: "Hina", salary: 45000 }, 
  { name: "Vishal", salary: 75000 }, 
  { name: "Rita", salary: 35000 }, 
  { name: "Amit", salary: 90000 }, 
  { name: "Sunil", salary: 60000 } 
]; 

for(i = 0; i < employees.length; i++) {
    const salary = employees[i].salary;
    
    if (salary > 50000) {
        console.log(salary)
    }
}


// 4. Count how many books belong to category "fiction". 
const books = [ 
  { title: "Book A", category: "fiction" }, 
  { title: "Book B", category: "science" }, 
  { title: "Book C", category: "fiction" }, 
  { title: "Book D", category: "history" }, 
  { title: "Book E", category: "fiction" }, 
  { title: "Book F", category: "math" }, 
  { title: "Book G", category: "fiction" }, 
  { title: "Book H", category: "science" }, 
  { title: "Book I", category: "fiction" }, 
  { title: "Book J", category: "novel" } 
]; 
let counter = 0;
for(i = 0; i < books.length; i++) {
    const belong = books[i].category;

    if (belong === "fiction") {
        counter++;
    }
}
console.log(`There are ${counter} categories of fictions`);



// 5. Create a new array of emails from users. 
const users = [ 
  { name: "Ali", email: "ali@gmail.com" }, 
  { name: "Rita", email: "rita@gmail.com" }, 
  { name: "Dev", email: "dev@yahoo.com" }, 
  { name: "Meera", email: "meera@gmail.com" }, 
  { name: "Raj", email: "raj@outlook.com" }, 
  { name: "Tina", email: "tina@gmail.com" }, 
  { name: "Karan", email: "karan@gmail.com" }, 
  { name: "Simran", email: "simran@yahoo.com" }, 
  { name: "Pooja", email: "pooja@gmail.com" }, 
  { name: "Vikas", email: "vikas@gmail.com" } 
];
let emails = [];

for (let i = 0; i < users.length; i++) {
    const element = users[i].email;
    // console.log(element)
    emails.push(element);
}
console.log(emails);


// 6. Find the order with the highest amount. 
const orders = [ 
  { id: 1, amount: 1500 }, 
  { id: 2, amount: 700 }, 
  { id: 3, amount: 2300 }, 
  { id: 4, amount: 5000 }, 
  { id: 5, amount: 3400 }, 
  { id: 6, amount: 280 }, 
  { id: 7, amount: 1200 }, 
  { id: 8, amount: 15000 }, 
  { id: 9, amount: 2500 }, 
  { id: 10, amount: 900 } 
];

orders.sort(function (a, b) {
    return a.amount - b.amount;
});
console.log(orders);

