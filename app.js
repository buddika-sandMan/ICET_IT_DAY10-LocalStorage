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

// customerList = [
//     {
//         name: "Buddika Abeykoon",
//         age: 33,
//         country: "Sri Lanka"
//     },
//     {
//         name: "John Doe",
//         age: 25,
//         country: "United States"
//     },
//     {
//         name: "Jane Smith",
//         age: 28,
//         country: "Canada"
//     }
// ]

// localStrorage.setItem("customerList", JSON.stringify(customerList));
// console.log(JSON.parse(localStorage.getItem("customerList")));
//=======================================================================
let customerList = JSON.parse(localStorage.getItem("customerList")) ||  [];


function clearStorageOnAction() {
    localStorage.clear();
    console.log("Local storage cleared!");
}


function addCustomerOnAction() {
    
    let customer = {
        id: document.getElementById("txtId").value,
        name: document.getElementById("txtname").value,
        age: document.getElementById("txtage").value,
        address: document.getElementById("txtaddress").value
    };

    customerList.push(customer);
    localStorage.setItem("customerList", JSON.stringify(customerList));
    loadTableOnAction();
}

function loadTableOnAction() {
    let tableBody = document.getElementById("tblCustomer");
    tableBody.innerHTML = "";
    customerList.forEach((customer) => {
        let row = `<tr>
                        <td>${customer.id}</td>
                        <td>${customer.name}</td>
                        <td>${customer.age}</td>
                        <td>${customer.address}</td>
                    </tr>`;
        tableBody.innerHTML += row;
    });
}

function searchCustomerOnAction() {
    let customer = customerList.find(customer => customer.id === document.getElementById("txtId").value);

    if (customer) {
        document.getElementById("txtId").value = customer.id;
        document.getElementById("txtname").value = customer.name;
        document.getElementById("txtage").value = customer.age;
        document.getElementById("txtaddress").value = customer.address;
    } else {
        alert("Customer not found!");
    }
}

function updateCustomerOnAction() {
    let customer = customerList.find(customer => customer.id === document.getElementById("txtId").value);

    if (customer) {
        customer.name = document.getElementById("txtname").value;
        customer.age = document.getElementById("txtage").value;
        customer.address = document.getElementById("txtaddress").value;

        localStorage.setItem("customerList", JSON.stringify(customerList));
        loadTableOnAction();
    } else {
        alert("Customer not found!");
    }
}

function deleteCustomerOnAction() {
    let customerIndex = customerList.findIndex(customer => customer.id === document.getElementById("txtId").value);

    if (customerIndex !== -1) {
        customerList.splice(customerIndex, 1);
        localStorage.setItem("customerList", JSON.stringify(customerList));
        loadTableOnAction();
    } else {
        alert("Customer not found!");
    }
}
//===============================================


const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("X-goog-api-key", "");

const raw = JSON.stringify({
  "contents": [
    {
      "parts": [
        {
          "text": "Who are you?"
        }
      ]
    }
  ]
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));