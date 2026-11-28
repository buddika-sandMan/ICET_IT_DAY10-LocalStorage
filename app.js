console.log("Hello World!");

// localStorage.setItem("name","Buddika Abeykoon");
// localStorage.setItem("age",33);
// localStorage.setItem("country","Sri Lanka");
// localStorage.clear();

// let name1 = localStorage.getItem("name");

// console.log(name1);
// console.log(typeof localStorage.getItem("age"));
// console.log(localStorage.getItem("country"));

// localStorage.removeItem("country");

// let customer = {
//     name: "Buddika Abeykoon",
//     age: 33,
//     country: "Sri Lanka"
// }

// localStorage.setItem("customer", JSON.stringify(customer));

// console.log(JSON.parse(localStorage.getItem("customer")));

customerList = [
    {
        name: "Buddika Abeykoon",
        age: 33,
        country: "Sri Lanka"
    },
    {
        name: "John Doe",
        age: 25,
        country: "United States"
    },
    {
        name: "Jane Smith",
        age: 28,
        country: "Canada"
    }
]

localStorage.setItem("customerList", JSON.stringify(customerList));
localStrorage.setItem("customerList", JSON.stringify(customerList));
console.log(JSON.parse(localStorage.getItem("customerList")));