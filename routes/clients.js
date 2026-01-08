const express = require("express");
const router = express.Router();
const db = require("../db");

// CREATE client
router.post("/", (req, res) => {
  const { Names, Sex, Address, Phone, Email } = req.body;
  const sql = "INSERT INTO clients (Names, Sex, Address, Phone, Email) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [Names, Sex, Address, Phone, Email], (err, result) => {
    if (err) {
      console.error('Error inserting client:', err);
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ message: "Client created", id: result.insertId });
  });
});

// READ all clients
router.get("/", (req, res) => {
  db.query("SELECT * FROM clients", (err, results) => {
    if (err) {
      console.error('Error fetching clients:', err);
      return res.status(500).json({ error: err.message });
    }
    res.status(200).json(results);
  });
});

// UPDATE client
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { Names, Sex, Address, Phone, Email } = req.body;
  const sql = "UPDATE clients SET Names=?, Sex=?, Address=?, Phone=?, Email=? WHERE ID=?";
  db.query(sql, [Names, Sex, Address, Phone, Email, id], (err, result) => {
    if (err) {
      console.error('Error updating client:', err);
      return res.status(500).json({ error: err.message });
    }
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Client not found" });
    res.status(200).json({ message: "Client updated" });
  });
});

// DELETE client
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM clients WHERE ID=?", [id], (err, result) => {
    if (err) {
      console.error('Error deleting client:', err);
      return res.status(500).json({ error: err.message });
    }
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Client not found" });
    res.status(200).json({ message: "Client deleted" });
  });
});

module.exports = router;