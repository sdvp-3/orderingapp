import { menuArray } from "/data.js";

const orderArray = [];
const itemsContainer = document.getElementById("section-container");
const outPutContainer = document.getElementById("output-continer");
const formItem = document.getElementById("payment-form");
const closeBtn = document.getElementById("close-btn");

formItem.addEventListener("submit", function (e) {
  e.preventDefault();

  const loginForm = new FormData(formItem);
  const name = loginForm.get("fullName");

  outPutContainer.innerHTML = `
  <div class="message">
    <p>Congratulations  <strong id="customer-name"> </strong>! Your order successfully accepted.</p>
  </div>
`;

  document.getElementById("customer-name").textContent = name;
  formItem.hidden = true;
  orderArray.length = 0;
  formItem.reset();
});

function renderItems() {
  return menuArray
    .map((item) => {
      const { name, ingredients, id, price, emoji } = item;
      return `
    <div class="order-items" data-id="${id}">
   <div class="emoji"> ${emoji} </div>
  <div class="description">
<strong>${name}</strong>
<p>${ingredients.join(", ")}</p>
         <strong>$${price}</strong>
</div>


<button class="add-btn" data-id="${id}">
+
</button>
    </div>
    `;
    })
    .join("");
}

itemsContainer.addEventListener("click", function (e) {
  const addBtn = e.target.closest(".add-btn");
  if (!addBtn) return;

  const id = Number(addBtn.dataset.id);
  const selectedItem = menuArray.find((item) => item.id === id);
  if (selectedItem) {
    orderArray.push(selectedItem);
    outPutContainer.innerHTML = orderItemsHtml();
  }
});

function orderItemsHtml() {
  if (orderArray.length === 0) return "";

  const total = orderArray.reduce((sum, item) => sum + item.price, 0);
  const orderLine = orderArray
    .map(
      (item, index) => `

<div class="item-prices">
<strong>${item.name}</strong>
<span class="remove" data-id="${index}">remove</span> 
<strong class="item-price">$${item.price}</strong>
</div>

  `,
    )
    .join("");

  return `
  
   <h3>Your Order</h3>
   
    <div class="order-lines">
      ${orderLine}
      <div class="total-price">
      <strong>Total Price:</strong>
      <strong class="total">$${total}</strong>
      </div>
    </div>

    <button class="complete-btn" >Complete order</button>
  
  
  `;
}
outPutContainer.addEventListener("click", function (e) {
  if (e.target.classList.contains("remove")) {
    const index = Number(e.target.dataset.id);
    orderArray.splice(index, 1);
    outPutContainer.innerHTML = orderItemsHtml();
  }
  if (e.target.classList.contains("complete-btn")) {
    formItem.hidden = false;
  }
});

closeBtn.addEventListener("click", function () {
  formItem.hidden = true;
});

itemsContainer.innerHTML = renderItems();
