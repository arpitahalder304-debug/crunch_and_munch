const PRODUCTS = [
  {id:1,name:"Classic Veg Burger",category:"Burgers",type:"veg",price:69,description:"Crispy veg patty, fresh lettuce and our signature sauce.",image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80",featured:true},
  {id:2,name:"Chicken Cheese Burger",category:"Burgers",type:"nonveg",price:129,description:"Juicy chicken patty with melted cheese.",image:"https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=700&q=80",featured:true},
  {id:3,name:"Veg Steamed Momos",category:"Momos",type:"veg",price:70,description:"Soft vegetable-filled momos with spicy chutney.",image:"https://images.unsplash.com/photo-1563245274-6e6e7b8b7b5b?auto=format&fit=crop&w=700&q=80",featured:true},
  {id:4,name:"Chicken Fried Momos",category:"Momos",type:"nonveg",price:110,description:"Golden fried momos with a tasty chicken filling.",image:"https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=700&q=80",featured:false},
  {id:5,name:"Veg Chowmein",category:"Chinese",type:"veg",price:90,description:"Street-style noodles tossed with crunchy vegetables.",image:"https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=700&q=80",featured:true},
  {id:6,name:"Chicken Hakka Noodles",category:"Chinese",type:"nonveg",price:130,description:"Wok-tossed noodles with chicken and sauces.",image:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=80",featured:false},
  {id:7,name:"Paneer Kathi Roll",category:"Rolls",type:"veg",price:100,description:"Spiced paneer wrapped in a soft flaky roll.",image:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=700&q=80",featured:false},
  {id:8,name:"Chicken Egg Roll",category:"Rolls",type:"nonveg",price:110,description:"A filling roll with chicken, egg and fresh onions.",image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80",featured:true},
  {id:9,name:"Margherita Pizza",category:"Pizza",type:"veg",price:119,description:"Classic pizza topped with cheese and herbs.",image:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80",featured:false},
  {id:10,name:"Chicken Pizza",category:"Pizza",type:"nonveg",price:179,description:"Chicken topping, cheese and delicious pizza sauce.",image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80",featured:false},
  {id:11,name:"Peri Peri Fries",category:"Snacks",type:"veg",price:89,description:"Crispy fries tossed in spicy peri peri seasoning.",image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=80",featured:false},
  {id:12,name:"Crispy Chicken",category:"Starters",type:"nonveg",price:159,description:"Crunchy chicken bites with a bold seasoning.",image:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=80",featured:false},
  {id:13,name:"Cold Coffee",category:"Drinks",type:"veg",price:79,description:"Chilled, creamy coffee for a refreshing break.",image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80",featured:false},
  {id:14,name:"Chocolate Brownie",category:"Desserts",type:"veg",price:89,description:"A rich chocolatey treat to finish your meal.",image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80",featured:false}
];

const OFFERS = [
  {title:"Burger Buddy Combo",description:"Classic Veg Burger + Peri Peri Fries + Cold Coffee.",price:199,image:"https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",items:[1,11,13]},
  {title:"Momo Masti Combo",description:"Veg Steamed Momos + Veg Chowmein.",price:145,image:"https://images.unsplash.com/photo-1563245274-6e6e7b8b7b5b?auto=format&fit=crop&w=800&q=80",items:[3,5]},
  {title:"Chicken Lover Combo",description:"Chicken Cheese Burger + Chicken Fried Momos.",price:219,image:"https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=80",items:[2,4]}
];

const CART_KEY = "crunchMunchCart";
const money = value => "₹" + value.toFixed(0);
const getCart = () => JSON.parse(localStorage.getItem(CART_KEY) || "[]");
const saveCart = cart => { localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateCartCount(); };
const getProduct = id => PRODUCTS.find(product => product.id === Number(id));

function addToCart(id) {
  const cart = getCart();
  const existing = cart.find(item => item.id === Number(id));
  if (existing) existing.quantity += 1;
  else cart.push({id:Number(id),quantity:1});
  saveCart(cart);
  alert(getProduct(id).name + " added to your cart!");
}
function updateCartCount() {
  const count = getCart().reduce((sum,item) => sum + item.quantity, 0);
  document.querySelectorAll(".cart-count").forEach(el => el.textContent = count);
}
function renderHeader() {
  const header = document.getElementById("site-header");
  if (!header) return;
  const current = location.pathname.split("/").pop() || "index.html";
  const links = [["index.html","Home"],["menu.html","Menu"],["offers.html","Offers"],["contact.html","About / Contact"]];
  header.innerHTML = `<nav class="site-nav"><div class="nav-inner">
    <a class="brand" href="index.html">🍔 CRUNCH <span>& MUNCH</span></a>
    <button class="menu-toggle" id="menu-toggle" aria-label="Open navigation">☰</button>
    <div class="nav-links" id="nav-links">
      ${links.map(([url,label]) => `<a class="${current===url?'active':''}" href="${url}">${label}</a>`).join("")}
      <a class="cart-link" href="cart.html">🛒 Cart <span class="cart-count">0</span></a>
    </div></div></nav>`;
  document.getElementById("menu-toggle").addEventListener("click", () => document.getElementById("nav-links").classList.toggle("open"));
  updateCartCount();
}
function renderFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) return;
  footer.className = "site-footer";
  footer.innerHTML = `<div class="footer-inner"><div><a class="brand" href="index.html">🍔 CRUNCH <span>& MUNCH</span></a><p>Street food, big mood! Serving delicious vegetarian and non-vegetarian favourites for every craving.</p></div><div class="footer-links"><a href="index.html">Home</a><a href="menu.html">Menu</a><a href="offers.html">Offers</a><a href="contact.html">Contact</a><a href="cart.html">Cart</a></div></div><div class="copyright">© ${new Date().getFullYear()} Crunch & Munch. Made with ❤️ for food lovers.</div>`;
}
function productCard(product) {
  return `<article class="food-card"><img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://placehold.co/600x400/fff4e5/e63924?text=Crunch+%26+Munch'"><div class="food-card-body"><div class="food-title-row"><h3>${product.name}</h3><span class="food-price">${money(product.price)}</span></div><p>${product.description}</p><div class="food-meta"><span class="food-tag ${product.type==='nonveg'?'nonveg':''}">${product.type==='veg'?'🟢 VEG':'🔴 NON-VEG'}</span><button class="add-btn" data-add="${product.id}">+ Add</button></div></div></article>`;
}
function bindAddButtons(root=document) {
  root.querySelectorAll("[data-add]").forEach(button => button.addEventListener("click", () => addToCart(button.dataset.add)));
}
function renderFeatured() {
  const area = document.getElementById("featured-products");
  if (!area) return;
  area.innerHTML = PRODUCTS.filter(p => p.featured).slice(0,4).map(productCard).join("");
  bindAddButtons(area);
}
function renderMenu() {
  const area = document.getElementById("menu-products");
  if (!area) return;
  const category = document.getElementById("category-filter");
  [...new Set(PRODUCTS.map(p=>p.category))].forEach(name => category.add(new Option(name,name)));
  const search = document.getElementById("menu-search");
  const type = document.getElementById("type-filter");
  function filter() {
    const term = search.value.toLowerCase().trim();
    const chosenCategory = category.value;
    const chosenType = type.value;
    const result = PRODUCTS.filter(p => (p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term)) && (chosenCategory==="all" || p.category===chosenCategory) && (chosenType==="all" || p.type===chosenType));
    area.innerHTML = result.length ? result.map(productCard).join("") : `<div class="empty-state"><span>🔎</span><h3>No food found</h3><p>Try another search or category.</p></div>`;
    document.getElementById("menu-count").textContent = `${result.length} delicious item(s)`;
    bindAddButtons(area);
  }
  search.addEventListener("input",filter); category.addEventListener("change",filter); type.addEventListener("change",filter);
  filter();
}
function renderOffers() {
  const area = document.getElementById("offers-grid");
  if (!area) return;
  area.innerHTML = OFFERS.map((offer,index)=>`<article class="offer-card"><img src="${offer.image}" alt="${offer.title}" loading="lazy"><div><span class="eyebrow">COMBO DEAL ${index+1}</span><h3>${offer.title}</h3><p>${offer.description}</p><div class="offer-price">${money(offer.price)}</div><button class="btn btn-primary" data-offer="${index}">Add combo to cart</button></div></article>`).join("");
  area.querySelectorAll("[data-offer]").forEach(button => button.addEventListener("click", () => {
    const offer = OFFERS[Number(button.dataset.offer)];
    const cart = getCart();
    offer.items.forEach(id => { const found=cart.find(item=>item.id===id); if(found) found.quantity++; else cart.push({id,quantity:1}); });
    saveCart(cart); alert("Combo items added! The cart contains the individual items. The combo price is not applied automatically.");
  }));
}
function renderCart() {
  const area = document.getElementById("cart-items");
  const summary = document.getElementById("cart-summary");
  if (!area || !summary) return;
  const cart = getCart();
  if (!cart.length) {
    area.innerHTML = `<div class="empty-state"><span>🛒</span><h2>Your cart is hungry!</h2><p>Add something delicious from our menu.</p><a class="btn btn-primary" href="menu.html">Explore menu</a></div>`;
    summary.innerHTML = `<h2>Order summary</h2><p class="muted">Your order total will appear here.</p>`;
    return;
  }
  area.innerHTML = cart.map(item => {
    const p=getProduct(item.id); if(!p) return "";
    return `<article class="cart-row"><img src="${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><p>${money(p.price)}</p><div class="quantity"><button data-change="${p.id}" data-step="-1" aria-label="Decrease quantity">−</button><strong>${item.quantity}</strong><button data-change="${p.id}" data-step="1" aria-label="Increase quantity">+</button></div><button class="remove-btn" data-remove="${p.id}">Remove</button></div><strong>${money(p.price*item.quantity)}</strong></article>`;
  }).join("");
  const subtotal=cart.reduce((sum,item)=>sum+getProduct(item.id).price*item.quantity,0);
  const delivery=subtotal>=299?0:30;
  summary.innerHTML = `<h2>Order summary</h2><div class="summary-line"><span>Subtotal</span><strong>${money(subtotal)}</strong></div><div class="summary-line"><span>Delivery</span><strong>${delivery===0?'FREE':money(delivery)}</strong></div><div class="summary-line summary-total"><span>Total</span><strong>${money(subtotal+delivery)}</strong></div><p class="form-note">Free delivery on orders of ₹299 or more (sample rule).</p><button class="btn btn-primary" id="checkout-btn">Continue to checkout</button><a class="btn btn-outline" href="menu.html">Add more food</a>`;
  area.querySelectorAll("[data-change]").forEach(button=>button.addEventListener("click",()=>{
    const items=getCart(), item=items.find(x=>x.id===Number(button.dataset.change));
    item.quantity+=Number(button.dataset.step); if(item.quantity<=0) saveCart(items.filter(x=>x.id!==item.id)); else saveCart(items); renderCart();
  }));
  area.querySelectorAll("[data-remove]").forEach(button=>button.addEventListener("click",()=>{saveCart(getCart().filter(x=>x.id!==Number(button.dataset.remove)));renderCart();}));
  document.getElementById("checkout-btn").addEventListener("click",checkout);
}
function checkout() {
  const name=prompt("Please enter your name:");
  if(!name) return;
  const phone=prompt("Please enter your phone number:");
  if(!phone) return;
  const address=prompt("Please enter your delivery address:");
  if(!address) return;
  const cart=getCart();
  const subtotal=cart.reduce((sum,item)=>sum+getProduct(item.id).price*item.quantity,0);
  const delivery=subtotal>=299?0:30;
  const lines=cart.map(item=>`${getProduct(item.id).name} x ${item.quantity} = ${money(getProduct(item.id).price*item.quantity)}`).join("%0A");
  const message=`Hello Crunch & Munch! I'd like to place an order.%0A%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AAddress: ${encodeURIComponent(address)}%0A%0A${lines}%0A%0ASubtotal: ${money(subtotal)}%0ADelivery: ${money(delivery)}%0ATotal: ${money(subtotal+delivery)}`;
  const whatsappNumber="91XXXXXXXXXX"; // Replace with the shop's WhatsApp number, including country code.
  if(whatsappNumber.includes("X")) { alert("Demo checkout ready! Add your shop WhatsApp number in js/app.js to send real orders."); return; }
  window.open(`https://wa.me/${whatsappNumber}?text=${message}`,"_blank");
}
function setupContactForm() {
  const form=document.getElementById("contact-form");
  if(!form) return;
  form.addEventListener("submit",event=>{
    event.preventDefault();
    const data=new FormData(form);
    const subject=encodeURIComponent("Website enquiry from "+data.get("name"));
    const body=encodeURIComponent(`Name: ${data.get("name")}\nContact: ${data.get("contact")}\n\nMessage:\n${data.get("message")}`);
    window.location.href=`mailto:YOUR-EMAIL@example.com?subject=${subject}&body=${body}`;
    document.getElementById("contact-note").textContent="Your email app should open with the message prepared. Replace the sample email address in js/app.js.";
  });
}
document.addEventListener("DOMContentLoaded",()=>{
  renderHeader(); renderFooter(); renderFeatured(); renderMenu(); renderOffers(); renderCart(); setupContactForm();
});
