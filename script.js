let products = [
  {id:1,name:"Neem Soap",price:120,category:"soap"},
  {id:2,name:"Aloe Soap",price:110,category:"soap"},
  {id:3,name:"Haldi Soap",price:130,category:"soap"},
  {id:4,name:"Rose Soap",price:125,category:"soap"},
  {id:5,name:"Charcoal Soap",price:140,category:"soap"},

  {id:6,name:"Coconut Oil",price:250,category:"oil"},
  {id:7,name:"Amla Oil",price:230,category:"oil"},
  {id:8,name:"Onion Oil",price:260,category:"oil"},
  {id:9,name:"Bhringraj Oil",price:270,category:"oil"},
  {id:10,name:"Massage Oil",price:300,category:"oil"},

  {id:11,name:"Face Wash",price:180,category:"face"},
  {id:12,name:"Face Cream",price:200,category:"face"},
  {id:13,name:"Face Serum",price:220,category:"face"},
  {id:14,name:"Face Scrub",price:210,category:"face"},
  {id:15,name:"Face Mask",price:190,category:"face"},

  {id:16,name:"Shampoo",price:210,category:"hair"},
  {id:17,name:"Conditioner",price:220,category:"hair"},
  {id:18,name:"Hair Serum",price:240,category:"hair"},
  {id:19,name:"Hair Pack",price:230,category:"hair"},
  {id:20,name:"Hair Spray",price:200,category:"hair"},

  {id:21,name:"Baby Cream",price:180,category:"face"},
  {id:22,name:"Lip Balm",price:90,category:"face"},
  {id:23,name:"Sunscreen",price:300,category:"face"},
  {id:24,name:"Body Lotion",price:190,category:"face"},
  {id:25,name:"Herbal Kit",price:500,category:"face"}
];

let cart = [];

/* DISPLAY */
function displayProducts(list) {
  let html = "";
  list.forEach(p => {
    html += `
      <div class="product" onclick="viewProduct(${p.id})">
        <h4>${p.name}</h4>
        <p>₹${p.price}</p>
      </div>
    `;
  });
  document.getElementById("product-list").innerHTML = html;
}

/* FILTER */
function filterProducts(cat) {
  if (cat === "all") {
    displayProducts(products);
  } else {
    displayProducts(products.filter(p => p.category === cat));
  }
}

/* SEARCH */
function searchProducts() {
  let value = document.getElementById("search").value.toLowerCase();
  displayProducts(products.filter(p => p.name.toLowerCase().includes(value)));
}

/* VIEW */
function viewProduct(id) {
  let p = products.find(x => x.id === id);

  document.getElementById("product-view").innerHTML = `
    <h2>${p.name}</h2>
    <h3>₹${p.price}</h3>
    <button onclick="addToCart(${p.id})">Add to Cart</button>
  `;
  document.getElementById("product-view").classList.remove("hidden");
}

/* CART */
function addToCart(id) {
  let product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

function updateCart() {
  let total = 0;
  let items = "";

  cart.forEach(item => {
    total += item.price;
    items += `<li>${item.name}</li>`;
  });

  document.getElementById("cart-items").innerHTML = items;
  document.getElementById("total").innerText = total;
  document.getElementById("cart-count").innerText = cart.length;
}

displayProducts(products);