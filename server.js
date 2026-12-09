
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(__dirname));

const TOTAL_TABLES = 10;

let orders = [];
let orderCounter = 1;

io.on("connection", socket => {
  socket.emit("orders-update", orders);

  // YANGI BUYURTMA
  socket.on("new-order", (data, callback) => {
    const table = Number(data?.table);

    if (
      !Number.isInteger(table) ||
      table < 1 ||
      table > TOTAL_TABLES ||
      !Array.isArray(data.items) ||
      !data.items.length ||
      data.items.some(item =>
        !item ||
        typeof item.name !== "string" ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1 ||
        !Number.isFinite(item.price) ||
        item.price < 0
      )
    ) {
      if (typeof callback === "function") {
        callback({
          success: false,
          message: "Buyurtma ma'lumotlari noto'g'ri."
        });
      }
      return;
    }

    const order = {
      id: orderCounter++,
      table,
      items: data.items.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price
      })),
      status: "Tayyorlanmoqda",
      time: new Date().toLocaleTimeString("uz-UZ")
    };

    orders.push(order);

    io.emit("orders-update", orders);

    if (typeof callback === "function") {
      callback({
        success: true,
        orderId: order.id
      });
    }
  });

  // BUYURTMA HOLATINI O'ZGARTIRISH
  socket.on("update-status", data => {
    if (!data) return;

    const allowed = ["Tayyorlanmoqda", "Tayyor"];
    if (!allowed.includes(data.status)) return;

    const order = orders.find(
      item => item.id === Number(data.id)
    );

    if (!order) return;

    order.status = data.status;
    io.emit("orders-update", orders);
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("GOLDEN TABLE server ishga tushdi!");
  console.log("Port: " + PORT);
  console.log("Stollar soni: 10 ta");
});
