let products = [];

function addProduct() {
  let name = document.getElementById("name").value;
  let code = document.getElementById("code").value;
  let color = document.getElementById("color").value;
  let location = document.getElementById("location").value;
  let quantity = document.getElementById("quantity").value;

  if (name === "" || code === "" || quantity === "") {
    alert("Please fill required fields");
    return;
  }

  let product = { name, code, color, location, quantity };
  products.push(product);

  displayProducts(products);

  document.getElementById("name").value = "";
  document.getElementById("code").value = "";
  document.getElementById("color").value = "";
  document.getElementById("location").value = "";
  document.getElementById("quantity").value = "";
}

function displayProducts(list) {
  let tableBody = document.querySelector("#table tbody");
  tableBody.innerHTML = "";

  list.forEach((p, index) => {
    let row = `
            <tr>
                <td>${p.name}</td>
                <td>${p.code}</td>
                <td>${p.color}</td>
                <td>${p.location}</td>
                <td>${p.quantity}</td>
                <td>
                    <button onclick="deleteProduct(${index})">Delete</button>
                </td>
            </tr>
        `;
    tableBody.innerHTML += row;
  });
}

function deleteProduct(index) {
  products.splice(index, 1);
  displayProducts(products);
}

function searchProduct() {
  let searchValue = document.getElementById("search").value.toLowerCase();

  let filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchValue) ||
      p.code.toLowerCase().includes(searchValue),
  );

  displayProducts(filtered);
}
