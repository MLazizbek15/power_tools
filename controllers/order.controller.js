const db = require("../config/db.config");

const getAllOrders = (req, res) => {
  db.query(
    `SELECT o.id, o.user_id, u.username, o.shop_id, s.name AS shop_name, o.total_price, o.status, o.created_at
     FROM orders o
     JOIN users u ON o.user_id = u.id
     JOIN shop s ON o.shop_id = s.id`,
    (err, results) => {
      if (err) return res.status(500).json({ message: "Database error", error: err });
      res.status(200).json(results);
    }
  );
};

const getOrderById = (req, res) => {
  const { id } = req.params;
  db.query(
    `SELECT o.id, o.user_id, u.username, o.shop_id, s.name AS shop_name, o.total_price, o.status, o.created_at
     FROM orders o
     JOIN users u ON o.user_id = u.id
     JOIN shop s ON o.shop_id = s.id
     WHERE o.id = ?`,
    [id],
    (err, results) => {
      if (err) return res.status(500).json({ message: "Database error", error: err });
      if (results.length === 0) return res.status(404).json({ message: "Order not found" });
      res.status(200).json(results[0]);
    }
  );
};

const createOrder = (req, res) => {
  const { user_id, shop_id, total_price, status } = req.body;
  if (!user_id || !shop_id || !total_price) {
    return res.status(400).json({ message: "user_id, shop_id va total_price majburiy" });
  }
  db.query(
    "INSERT INTO orders (user_id, shop_id, total_price, status) VALUES (?, ?, ?, ?)",
    [user_id, shop_id, total_price, status || "pending"],
    (err, results) => {
      if (err) return res.status(500).json({ message: "Database error", error: err });
      res.status(201).json({ id: results.insertId, user_id, shop_id, total_price, status: status || "pending" });
    }
  );
};

const updateOrder = (req, res) => {
  const { id } = req.params;
  const { user_id, shop_id, total_price, status } = req.body;
  db.query(
    "UPDATE orders SET user_id = ?, shop_id = ?, total_price = ?, status = ? WHERE id = ?",
    [user_id, shop_id, total_price, status, id],
    (err, results) => {
      if (err) return res.status(500).json({ message: "Database error", error: err });
      if (results.affectedRows == 0) return res.status(404).json({ message: "Order not found" });
      res.status(200).json({ message: "Order updated successfully" });
    }
  );
};

const deleteOrder = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM orders WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    if (results.affectedRows == 0) return res.status(404).json({ message: "Order not found" });
    res.status(200).json({ message: "Order deleted successfully" });
  });
};

module.exports = {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder,
};
