const loginForm = document.getElementById("login-form");
const message = document.getElementById("message");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^(?:\+256|0)(7[0-9]\d{7})$/;
const inputNameRegex = /^[A-Z][a-zA-Z\s]{2,49}$/;
const vehicleNumberRegex = /^[A-Z]{3}\s?[0-9]{3}[A-Z]?$/i;

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const inputName = document.getElementById("exampleInputName").value.trim();
  const inputEmail = document.getElementById("exampleInputEmail1").value.trim();
  const vehicleNumber = document.getElementById("vehicleNumber").value.trim();
  const phoneNumber = document.getElementById("phoneNumber").value.trim();

  if (inputEmail === "") {
    message.textContent = "Customer email required";
    message.className = "text-danger";
    return;
  }
  if (inputName === "") {
    message.textContent = "Name required";
    message.className = "text-danger";
    return;
  }
  if (vehicleNumber === "") {
    message.textContent = "Number plate required";
    message.className = "text-danger";
    return;
  }
  if (phoneNumber === "") {
    message.textContent = "Phone number required";
    message.className = "text-danger";
    return;
  }
  if (!emailRegex.test(inputEmail)) {
    message.textContent = "Enter valid email";
    message.className = "text-danger";
    return;
  }
  if (!phoneRegex.test(phoneNumber)) {
    message.textContent = "Phone number should be like 0785454434 or +256785454434";
    message.className = "text-danger";
    return;
  }
  if (!inputNameRegex.test(inputName)) {
    message.textContent = "Name must start with capital letter and contain only letters";
    message.className = "text-danger";
    return;
  }
  if (!vehicleNumberRegex.test(vehicleNumber)) {
    message.textContent = "Vehicle number plate should be like UBA 123W or UBA123W";
    message.className = "text-danger";
    return;
  }

  const customers = JSON.parse(localStorage.getItem("customers")) || [];
  const newCustomer = {
    name: inputName,
    email: inputEmail,
    phone: phoneNumber,
    vehicle: vehicleNumber
  };

  customers.push(newCustomer);
  localStorage.setItem("customers", JSON.stringify(customers));

  message.textContent = "Customer registered successfully";
  message.className = "text-success";
  loginForm.reset();
});

