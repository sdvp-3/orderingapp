import { menuArray } from "/data.js";

const orderArray = [];
const itemsContainer = document.getElementById("section-container");
const outPutContainer = document.getElementById("output-continer");
const formItem = document.getElementById("payment-form");
const closeBtn = document.getElementById("close-btn");
const payBtn = document.getElementById("pay-btn")
const inputName = document.getElementById("card-name")
const inputCardNum=document.getElementById("card-number")
const inputCvv = document.getElementById("card-cvv")
formItem.addEventListener('submit', function(e){
  e.preventDefault();
  const name = inputName.value
  outPutContainer.innerHTML = `
  <div class="message">
    <p>Congratulations<strong> ${name}!</strong> Your order successfully accepted.</p>
  </div>
`
formItem.hidden=true;
orderArray.length = 0
inputCardNum.value ='';
inputCvv.value = '';
inputName.value ='';

})



function renderItems() {
  return menuArray
    .map((item) => {
      const { name, ingredients, id, price, emoji } = item;

      return `
    <div class="order-items" data-id="${id}">
    
   <div class="emoji"> ${emoji} </div>
         <div class="description">
             <strong>${name}</strong>
             <p>${ingredients}</p>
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
  if (e.target.classList.contains("add-btn")) {
    const id = e.target.closest(".order-items").dataset.id;

    const selectedItem = menuArray.find((item) => item.id === Number(id));
    orderArray.push(selectedItem);

    outPutContainer.innerHTML = orderItemsHtml();
  }
  
});



function orderItemsHtml() {
  if (orderArray.length === 0) {
    outPutContainer.innerHTML = "";
  }
  const total = orderArray.reduce((sum, item) => sum + item.price, 0);
  const orderLine = orderArray.map(
      (item, index) => `

<div class="item-prices">
<strong>${item.name}</strong>
<span class="remove" data-id="${index}">remove</span> 
<strong class="item-price">$${item.price}</strong>
</div>

  
  </div>


  `,
    )
    .join("");

  return `
  
   <h3>Your Order</h3>
   
    <div class="order-lines">
      ${orderLine}
      <div class="total-price">
      <strong>Total:</strong>
      <strong class="total">$${total}</strong>
      </div>
    </div>

    <button class="complate-btn" >Complete order</button>
  
  
  `;
}
outPutContainer.addEventListener("click", function (e) {
  if (e.target.classList.contains("remove")) {
    const index = Number(e.target.dataset.id);

    orderArray.splice(index, 1);
    outPutContainer.innerHTML = orderItemsHtml();
  }
  if (e.target.classList.contains("complate-btn")) {
    formItem.hidden = false;
  }
});

closeBtn.addEventListener("click", function () {
  formItem.hidden = true;
});

itemsContainer.innerHTML = renderItems();
