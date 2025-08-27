const db = require("../config/db.config");

const getAllShops = (req, res) => {
  db.query("SELECT * FROM shop", (err, results) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    res.status(200).json(results);
  });
};

const getShopById = (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM shop WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    if (results.length == 0) return res.status(404).json({ message: "Shop not found" });
    res.status(200).json(results[0]);
  });
};

const createShop = (req, res) => {
  const { name, address, district_id, phone } = req.body;
  if (!name || !address || !district_id) {
    return res.status(400).json({ message: "Name, address va district_id majburiy" });
  }
  db.query(
    "INSERT INTO shop (name, address, district_id, phone) VALUES (?, ?, ?, ?)",
    [name, address, district_id, phone],
    (err, results) => {
      if (err) return res.status(500).json({ message: "Database error", error: err });
      res.status(201).json({ id: results.insertId, name, address, district_id, phone });
    }
  );
};

const updateShop = (req, res) => {
  const { id } = req.params;
  const { name, address, district_id, phone } = req.body;
  db.query(
    "UPDATE shop SET name = ?, address = ?, district_id = ?, phone = ? WHERE id = ?",
    [name, address, district_id, phone, id],
    (err, results) => {
      if (err) return res.status(500).json({ message: "Database error", error: err });
      if (results.affectedRows == 0) return res.status(404).json({ message: "Shop not found" });
      res.status(200).json({ message: "Shop updated successfully" });
    }
  );
};

const deleteShop = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM shop WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    if (results.affectedRows == 0) return res.status(404).json({ message: "Shop not found" });
    res.status(200).json({ message: "Shop deleted successfully" });
  });
};

module.exports = {
  getAllShops,
  getShopById,
  createShop,
  updateShop,
  deleteShop,
};
