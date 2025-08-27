const db = require("../config/db.config");

const getAllTools = (req, res) => {
  db.query("SELECT * FROM tool", (err, results) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    res.status(200).json(results);
  });
};

const getToolById = (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM tool WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    if (results.length == 0) return res.status(404).json({ message: "Tool not found" });
    res.status(200).json(results[0]);
  });
};

const createTool = (req, res) => {
  const { name, description, category, brand } = req.body;
  if (!name) return res.status(400).json({ message: "name majburiy" });

  db.query(
    "INSERT INTO tool (name, description, category, brand) VALUES (?, ?, ?, ?)",
    [name, description, category, brand],
    (err, results) => {
      if (err) return res.status(500).json({ message: "Database error", error: err });
      res.status(201).json({ id: results.insertId, name, description, category, brand });
    }
  );
};

const updateTool = (req, res) => {
  const { id } = req.params;
  const { name, description, category, brand } = req.body;

  db.query(
    "UPDATE tool SET name = ?, description = ?, category = ?, brand = ? WHERE id = ?",
    [name, description, category, brand, id],
    (err, results) => {
      if (err) return res.status(500).json({ message: "Database error", error: err });
      if (results.affectedRows == 0) return res.status(404).json({ message: "Tool not found" });
      res.status(200).json({ message: "Tool updated successfully" });
    }
  );
};


const deleteTool = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM tool WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    if (results.affectedRows == 0) return res.status(404).json({ message: "Tool not found" });
    res.status(200).json({ message: "Tool deleted successfully" });
  });
};

module.exports = {
  getAllTools,
  getToolById,
  createTool,
  updateTool,
  deleteTool,
};
