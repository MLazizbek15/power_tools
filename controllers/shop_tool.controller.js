const db = require("../config/db.config");

const getAllShopTools = (req, res) => {
  db.query(
    `SELECT st.id, st.shop_id, s.name AS shop_name, st.tool_id, t.name AS tool_name, st.stock, st.price
     FROM shop_tool st
     JOIN shop s ON st.shop_id = s.id
     JOIN tool t ON st.tool_id = t.id`,
    (err, results) => {
      if (err) return res.status(500).json({ message: "Database error", error: err });
      res.status(200).json(results);
    }
  );
};


const getShopToolById = (req, res) => {
  const { id } = req.params;
  db.query(
    `SELECT st.id, st.shop_id, s.name AS shop_name, st.tool_id, t.name AS tool_name, st.stock, st.price
     FROM shop_tool st
     JOIN shop s ON st.shop_id = s.id
     JOIN tool t ON st.tool_id = t.id
     WHERE st.id = ?`,
    [id],
    (err, results) => {
      if (err) return res.status(500).json({ message: "Database error", error: err });
      if (results.length == 0) return res.status(404).json({ message: "Shop tool not found" });
      res.status(200).json(results[0]);
    }
  );
};


const createShopTool = (req, res) => {
  const { shop_id, tool_id, stock, price } = req.body;
  if (!shop_id || !tool_id || !stock || !price) {
    return res.status(400).json({ message: "shop_id, tool_id, stock va price majburiy" });
  }
  db.query(
    "INSERT INTO shop_tool (shop_id, tool_id, stock, price) VALUES (?, ?, ?, ?)",
    [shop_id, tool_id, stock, price],
    (err, results) => {
      if (err) return res.status(500).json({ message: "Database error", error: err });
      res.status(201).json({ id: results.insertId, shop_id, tool_id, stock, price });
    }
  );
};


const updateShopTool = (req, res) => {
  const { id } = req.params;
  const { shop_id, tool_id, stock, price } = req.body;
  db.query(
    "UPDATE shop_tool SET shop_id = ?, tool_id = ?, stock = ?, price = ? WHERE id = ?",
    [shop_id, tool_id, stock, price, id],
    (err, results) => {
      if (err) return res.status(500).json({ message: "Database error", error: err });
      if (results.affectedRows === 0) return res.status(404).json({ message: "Shop tool not found" });
      res.status(200).json({ message: "Shop tool updated successfully" });
    }
  );
};


const deleteShopTool = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM shop_tool WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    if (results.affectedRows === 0) return res.status(404).json({ message: "Shop tool not found" });
    res.status(200).json({ message: "Shop tool deleted successfully" });
  });
};

module.exports = {
  getAllShopTools,
  getShopToolById,
  createShopTool,
  updateShopTool,
  deleteShopTool,
};
