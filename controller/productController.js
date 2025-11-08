import db from "../config/db.js";

// GET semua produk (hanya untuk user login)
export const getProducts = (req, res) => {
  db.query("SELECT * FROM products", (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};

// TAMBAH produk baru
export const addProduct = (req, res) => {
  const { name, price } = req.body;
  if (!name || !price)
    return res.status(400).json({ message: "Nama dan harga wajib diisi" });

  const sql = "INSERT INTO products (name, price) VALUES (?, ?)";
  db.query(sql, [name, price], (err) => {
    if (err) return res.status(500).json({ message: err.message });
    res.status(201).json({ message: "Produk berhasil ditambahkan" });
  });
};
