
const socket = typeof io !== "undefined" ? io() : {
  on: () => {},
  emit: (event, data, callback) => {
    if (typeof callback === "function") {
      callback({ success: false });
    }
  }
};

// MAHSULOTLAR
const products = [
  // MILLIY TAOMLAR
  {id:1,name:"O'zbek palovi",category:"national",price:45000,description:"An'anaviy o'zbek palovi",image:"https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600"},
  {id:2,name:"Manti",category:"national",price:35000,description:"Go'shtli va mazali manti",image:"https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600"},
  {id:3,name:"Lag'mon",category:"national",price:40000,description:"Qo'l cho'zma lag'mon",image:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600"},
  {id:4,name:"Shashlik",category:"national",price:18000,description:"Ko'mirda pishirilgan shashlik",image:"https://images.unsplash.com/photo-1544025162-d76694265947?w=600"},
  {id:5,name:"Somsa",category:"national",price:12000,description:"Tandir somsasi",image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600"},
  {id:6,name:"Norin",category:"national",price:38000,description:"An'anaviy norin taomi",image:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600"},

  // FAST FOOD
  {id:7,name:"Cheeseburger",category:"fastfood",price:38000,description:"Pishloqli mazali burger",image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"},
  {id:8,name:"Lavash",category:"fastfood",price:32000,description:"Mol go'shtli lavash",image:"https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600"},
  {id:9,name:"Pizza",category:"fastfood",price:65000,description:"Pishloqli italyancha pizza",image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"},
  {id:10,name:"Kartoshka fri",category:"fastfood",price:18000,description:"Qarsildoq kartoshka",image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"},

  // SALATLAR
  {id:11,name:"Sezar salati",category:"salad",price:35000,description:"Tovuq go'shti va maxsus sous",image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600"},
  {id:12,name:"Grecheskiy salat",category:"salad",price:30000,description:"Yangi sabzavot va pishloq",image:"https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600"},
  {id:13,name:"Achchiq-chuchuk",category:"salad",price:18000,description:"Pomidor va piyoz salati",image:"https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=600"},

  // ICHIMLIKLAR
  {id:14,name:"Coca-Cola",category:"drink",price:12000,description:"Sovuq Coca-Cola",image:"https://images.unsplash.com/photo-1554866585-cd94860890b7?w=600"},
 {id:15,name:"Limonad",category:"drink",price:18000,description:"Yangi limonli ichimlik",image:"https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80"},
  {id:16,name:"Apelsin sharbati",category:"drink",price:22000,description:"Tabiiy apelsin sharbati",image:"https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600"},
  {id:17,name:"Mineral suv",category:"drink",price:7000,description:"Toza mineral suv",image:"https://images.unsplash.com/photo-1560023907-5f339617ea30?w=600"},

  // KOFE
  {id:18,name:"Espresso",category:"coffee",price:18000,description:"Klassik italyan kofesi",image:"https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600"},
  {id:19,name:"Cappuccino",category:"coffee",price:25000,description:"Sut ko'pigi bilan kofe",image:"https://images.unsplash.com/photo-1534778101976-62847782c213?w=600"},
  {id:20,name:"Latte",category:"coffee",price:27000,description:"Mayin sutli kofe",image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"},
  {id:21,name:"Americano",category:"coffee",price:20000,description:"Klassik qora kofe",image:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600"},

  // CHOYLAR
  {id:22,name:"Ko'k choy",category:"tea",price:10000,description:"An'anaviy ko'k choy",image:"https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600"},
  {id:23,name:"Qora choy",category:"tea",price:10000,description:"Xushbo'y qora choy",image:"https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600"},

  // DESERTLAR
  {id:24,name:"Cheesecake",category:"dessert",price:30000,description:"Mayin pishloqli desert",image:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600"},
  {id:25,name:"Tiramisu",category:"dessert",price:32000,description:"Italyancha shirinlik",image:"https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600"},
  {id:26,name:"Muzqaymoq",category:"dessert",price:18000,description:"Turli ta'mdagi muzqaymoq",image:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600"}
];

// STOL RAQAMINI URL DAN OLISH
const params = new URLSearchParams(window.location.search);
const tableNumber = (params.get("table") || "").trim();

document.getElementById("tableInfo").textContent =
  tableNumber && /^[1-9]\d*$/.test(tableNumber)
    ? `Siz ${tableNumber}-stol uchun menyudasiz.`
    : "Demo rejim — stol raqami belgilanmagan.";

let cart = [];

// NARX FORMATLASH
function formatPrice(price) {
  return price.toLocaleString("uz-UZ");
}

// MENYUNI CHIQARISH
function renderProducts(items = products) {
  document.getElementById("foodGrid").innerHTML = items.map(item => `
    <article class="food-card">
      <img src="${item.image}" alt="${item.name}" loading="lazy">
      <div class="food-info">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="food-footer">
          <span class="price">${formatPrice(item.price)} so'm</span>
          <button class="add-btn" onclick="addToCart(${item.id})">
            + Qo'shish
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

// KATEGORIYANI TANLASH
function filterMenu(category, button) {
  document.querySelectorAll(".category").forEach(btn =>
    btn.classList.remove("active")
  );

  button.classList.add("active");

  const filtered = category === "all"
    ? products
    : products.filter(item => item.category === category);

  renderProducts(filtered);
}

// SAVATCHAGA QO'SHISH
function addToCart(id) {
  const product = products.find(item => item.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({...product, quantity:1});
  }

  renderCart();
}

// SAVATCHANI YANGILASH
function renderCart() {
  document.getElementById("cartCount").textContent =
    cart.reduce((sum,item) => sum + item.quantity, 0);

  document.getElementById("cartItems").innerHTML =
    cart.length
      ? cart.map(item => `
        <div class="cart-item">
          <div>
            <strong>${item.name}</strong>
            <p>${formatPrice(item.price)} so'm × ${item.quantity}</p>
          </div>
          <div>
            <strong>${formatPrice(item.price * item.quantity)}</strong>
            <button onclick="removeFromCart(${item.id})">−</button>
            <button onclick="addToCart(${item.id})">+</button>
          </div>
        </div>
      `).join("")
      : "<p>Savatcha hozircha bo'sh.</p>";

  const total = cart.reduce(
    (sum,item) => sum + item.price * item.quantity, 0
  );

  document.getElementById("totalPrice").textContent =
    formatPrice(total);
}

// MAHSULOT MIQDORINI KAMAYTIRISH
function removeFromCart(id) {
  const item = cart.find(item => item.id === id);
  if (!item) return;

  item.quantity--;

  if (item.quantity <= 0) {
    cart = cart.filter(item => item.id !== id);
  }

  renderCart();
}

// SAVATCHANI OCHISH/YOPISH
function toggleCart() {
  document.getElementById("cartPanel").classList.toggle("open");
  document.getElementById("cartOverlay").classList.toggle("open");
}

// BUYURTMA YUBORISH
function placeOrder() {
  const message = document.getElementById("orderMessage");

  if (!tableNumber || !/^[1-9]\d*$/.test(tableNumber)) {
    message.textContent =
      "Stol raqami topilmadi. Manzilga ?table=5 qo'shib kiring.";
    return;
  }

  if (!cart.length) {
    message.textContent = "Savatchangiz bo'sh!";
    return;
  }

  const orderData = {
    table: tableNumber,
    items: cart.map(item => ({
      name: item.name,
      quantity: item.quantity,
      price: item.price
    }))
  };

  message.textContent = "Buyurtma yuborilmoqda...";

  socket.timeout(5000).emit("new-order", orderData, (error, response) => {
    if (error || !response || !response.success) {
      message.textContent =
        "Server bilan aloqa yo'q. Qayta urinib ko'ring.";
      return;
    }

    message.textContent =
      "Buyurtma qabul qilindi! №" + response.orderId;

    cart = [];
    renderCart();
  });
}

renderProducts();
renderCart();
