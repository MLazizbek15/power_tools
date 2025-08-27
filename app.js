require("dotenv").config();
const express = require("express");
const app = express();

app.use(express.json());

const userRoutes = require("./routes/user.routes");
const districtRoutes = require("./routes/district.routes");
const shopRoutes = require("./routes/shop.routes");
const toolRoutes = require("./routes/tool.routes");
const shopToolRoutes = require("./routes/shop_tool.routes");
const orderRoutes = require("./routes/order.routes");

app.use("/api/users", userRoutes);
app.use("/api/districts", districtRoutes);
app.use("/api/shops", shopRoutes);
app.use("/api/tools", toolRoutes);
app.use("/api/shop-tools", shopToolRoutes);
app.use("/api/orders", orderRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
