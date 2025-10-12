const products = [
  {
    name: "Wireless Mouse",
    price: "₹499",
    image: "mouse.jpg"
  },
  {
    name: "Bluetooth Speaker",
    price: "₹1,299",
    image: "bspeaker.jpg"
  },
  {
    name: "Smart LED Bulb",
    price: "₹349",
    image: "bulb.jpg"
  }
];

const productList = document.getElementById("product-list");

products.forEach(product => {
  const div = document.createElement("div");
  div.className = "product";
  div.innerHTML = `
    <img src="${product.image}" alt="${product.name}" />
    <h3>${product.name}</h3>
    <p><strong>${product.price}</strong></p>
    <button>Add to Cart</button>
  `;
  productList.appendChild(div);
});
