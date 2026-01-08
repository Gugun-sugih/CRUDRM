const API_CUSTOMERS = "http://localhost:5000/customers";
const API_CARS = "http://localhost:5000/cars";
const API_RENTALS = "http://localhost:5000/rentals";

let editCustomerId = null;
let editCarId = null;

// ---------------- TAB SWITCH ----------------
function showTab(tabId, btn) {
  document.querySelectorAll(".content").forEach(el => el.classList.remove("active"));
  document.querySelectorAll(".tab").forEach(el => el.classList.remove("active"));

  document.getElementById(tabId).classList.add("active");
  btn.classList.add("active");
}

// ---------------- CUSTOMERS CRUD ----------------
async function loadCustomers() {
  const res = await fetch(API_CUSTOMERS);
  const customers = await res.json();

  const table = document.getElementById("customerTable");
  table.innerHTML = "";

  customers.forEach(c => {
    table.innerHTML += `
      <tr>
        <td>${c.name}</td>
        <td>${c.phone}</td>
        <td>${c.address}</td>
        <td>
          <button 
            class="btn edit"
            data-id="${c.id}"
            data-name="${c.name}"
            data-phone="${c.phone}"
            data-address="${c.address}"
            onclick="handleEditCustomer(this)">
            Edit
          </button>
          <button class="btn delete" onclick="deleteCustomer(${c.id})">Delete</button>
        </td>
      </tr>
    `;
  });

  // Update select rental
  const select = document.getElementById("rentalCustomer");
  select.innerHTML = customers.map(c => `<option value="${c.id}">${c.name}</option>`).join("");
}

document.getElementById("customerForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: custName.value,
    phone: custPhone.value,
    address: custAddress.value
  };

  if (editCustomerId) {
    await fetch(`${API_CUSTOMERS}/${editCustomerId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    editCustomerId = null;
    document.querySelector("#customerForm button").innerText = "Tambah";
  } else {
    await fetch(API_CUSTOMERS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
  }

  e.target.reset();
  loadCustomers();
});

function handleEditCustomer(btn) {
  custName.value = btn.dataset.name;
  custPhone.value = btn.dataset.phone;
  custAddress.value = btn.dataset.address;
  editCustomerId = btn.dataset.id;

  document.querySelector("#customerForm button").innerText = "Update";
}

async function deleteCustomer(id) {
  await fetch(`${API_CUSTOMERS}/${id}`, { method: "DELETE" });
  loadCustomers();
}

// ---------------- CARS CRUD ----------------
async function loadCars() {
  const res = await fetch(API_CARS);
  const cars = await res.json();

  const table = document.getElementById("carTable");
  table.innerHTML = "";

  cars.forEach(c => {
    table.innerHTML += `
      <tr>
        <td>${c.brand}</td>
        <td>${c.type}</td>
        <td>${c.plate}</td>
        <td>${c.pricePerDay}</td>
        <td>${c.status}</td>
        <td>
          <button 
            class="btn edit"
            data-id="${c.id}"
            data-brand="${c.brand}"
            data-type="${c.type}"
            data-plate="${c.plate}"
            data-price="${c.pricePerDay}"
            onclick="handleEditCar(this)">
            Edit
          </button>
          <button class="btn delete" onclick="deleteCar(${c.id})">Delete</button>
        </td>
      </tr>
    `;
  });

  // Update select rental
  const select = document.getElementById("rentalCar");
  select.innerHTML = cars.map(c => `<option value="${c.id}" data-price="${c.pricePerDay}">${c.brand} - ${c.type}</option>`).join("");
}

document.getElementById("carForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    brand: carBrand.value,
    type: carType.value,
    plate: carPlate.value,
    pricePerDay: carPrice.value
  };

  if (editCarId) {
    await fetch(`${API_CARS}/${editCarId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    editCarId = null;
    document.querySelector("#carForm button").innerText = "Tambah";
  } else {
    await fetch(API_CARS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
  }

  e.target.reset();
  loadCars();
});

function handleEditCar(btn) {
  carBrand.value = btn.dataset.brand;
  carType.value = btn.dataset.type;
  carPlate.value = btn.dataset.plate;
  carPrice.value = btn.dataset.price;
  editCarId = btn.dataset.id;

  document.querySelector("#carForm button").innerText = "Update";
}

async function deleteCar(id) {
  await fetch(`${API_CARS}/${id}`, { method: "DELETE" });
  loadCars();
}

// ---------------- RENTALS CRUD ----------------
async function loadRentals() {
  const res = await fetch(API_RENTALS);
  const rentals = await res.json();

  const table = document.getElementById("rentalTable");
  table.innerHTML = "";

  rentals.forEach(r => {
    table.innerHTML += `
      <tr>
        <td>${r.customer.name}</td>
        <td>${r.car.brand} - ${r.car.type}</td>
        <td>${r.startDate}</td>
        <td>${r.endDate}</td>
        <td>${r.totalPrice}</td>
        <td>
          <button class="btn delete" onclick="deleteRental(${r.id})">Delete</button>
        </td>
      </tr>
    `;
  });
}

document.getElementById("rentalForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const customerId = document.getElementById("rentalCustomer").value;
  const carId = document.getElementById("rentalCar").value;

  const startDateValue = document.getElementById("startDate").value;
  const endDateValue = document.getElementById("endDate").value;

  const start = new Date(startDateValue);
  const end = new Date(endDateValue);

  if (end < start) {
    alert("End Date tidak boleh lebih kecil dari Start Date!");
    return;
  }

  const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

  const selectedCar = document.getElementById("rentalCar").options[
    document.getElementById("rentalCar").selectedIndex
  ];
  const pricePerDay = parseInt(selectedCar.getAttribute("data-price"));

  const totalPrice = days * pricePerDay;

  await fetch(API_RENTALS, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      customerId,
      carId,
      startDate: startDateValue,
      endDate: endDateValue,
      totalPrice
    })
  });

  e.target.reset();
  loadRentals();
});

async function deleteRental(id) {
  await fetch(`${API_RENTALS}/${id}`, { method: "DELETE" });
  loadRentals();
}

// Load all
loadCustomers();
loadCars();
loadRentals();
