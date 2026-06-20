let cart = [];

function addToCart(item, price) {
  let existing = cart.find(c => c.item === item);
  if (existing) {
    existing.quantity++;
    existing.subtotal = existing.quantity * existing.price;
  } else {
    cart.push({ item, price, quantity: 1, subtotal: price });
  }
  updateCart();
}

function removeFromCart(item) {
  cart = cart.filter(c => c.item !== item);
  updateCart();
}

function increaseQty(item) {
  let product = cart.find(c => c.item === item);
  if (product) {
    product.quantity++;
    product.subtotal = product.quantity * product.price;
    updateCart();
  }
}

function decreaseQty(item) {
  let product = cart.find(c => c.item === item);
  if (product) {
    if (product.quantity > 1) {
      product.quantity--;
      product.subtotal = product.quantity * product.price;
    } else {
      removeFromCart(item);
    }
    updateCart();
  }
}

function updateCart() {
  const cartList = document.getElementById("cart");
  cartList.innerHTML = "";
  let total = 0;

  cart.forEach(c => {
    total += c.subtotal;
    const li = document.createElement("li");
    li.innerHTML = `
      ${c.item} - ₹${c.price} × ${c.quantity} = ₹${c.subtotal}
      <button onclick="increaseQty('${c.item}')">+</button>
      <button onclick="decreaseQty('${c.item}')">-</button>
      <button onclick="removeFromCart('${c.item}')">Remove</button>
    `;
    cartList.appendChild(li);
  });

  document.getElementById("total").innerText = total;
}

function printBill() {
  let total = cart.reduce((sum, c) => sum + c.subtotal, 0);
  let billWindow = window.open("", "Bill", "width=600,height=400");
  billWindow.document.write("<h1>🧾 Supermarket Bill</h1>");
  billWindow.document.write("<ul>");

  cart.forEach(c => {
    billWindow.document.write(
      `<li>${c.item} - ₹${c.price} × ${c.quantity} = ₹${c.subtotal}</li>`
    );
  });

  billWindow.document.write("</ul>");
  billWindow.document.write(`<h2>Total: ₹${total}</h2>`);
  billWindow.document.write("<p>Thank you for shopping with us!</p>");
  billWindow.document.close();
  billWindow.print();
}
