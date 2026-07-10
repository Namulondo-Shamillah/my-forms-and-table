const tableBody = document.querySelector("#dataTable tbody");

document.addEventListener("DOMContentLoaded", () => {
  const customers = JSON.parse(localStorage.getItem("customers")) || [];

  customers.forEach((customer) => {
    const newRow = document.createElement("tr");
    newRow.innerHTML = `
      <td>${customer.name}</td>
      <td>${customer.email}</td>
      <td>${customer.phone}</td>
      <td>${customer.vehicle}</td>
    `;
    tableBody.appendChild(newRow);
  });
});

document.getElementById("clearBtn").addEventListener("click", () => {
  localStorage.removeItem("customers");
  tableBody.innerHTML = "";
});