const db = require("../config/db.config");

const getAllDistricts = (req, res) => {
  db.query("SELECT * FROM district", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

const getDistrictById = (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM district WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    if (results.length == 0) return res.status(404).json({ message: "District not found" });
    res.json(results[0]);
  });
};

const createDistrict = (req, res) => {
  const { name } = req.body;
  db.query("INSERT INTO district (name) VALUES (?)", [name], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "District created successfully", id: result.insertId });
  });
};

const updateDistrict = (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  db.query("UPDATE district SET name = ? WHERE id = ?", [name, id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    if (result.affectedRows == 0) return res.status(404).json({ message: "District not found" });
    res.json({ message: "District updated successfully" });
  });
};

const deleteDistrict = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM district WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    if (result.affectedRows == 0) return res.status(404).json({ message: "District not found" });
    res.json({ message: "District deleted successfully" });
  });
};

module.exports = {
  getAllDistricts,
  getDistrictById,
  createDistrict,
  updateDistrict,
  deleteDistrict,
};
