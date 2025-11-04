const db = require("../config/db");

// Ambil semua data mobil
exports.getAllCars = (req, res) => {
  db.query("SELECT * FROM cars", (err, results) => {
    if (err)
      return res.status(500).json({ message: "Gagal mengambil data mobil" });
    res.json(results);
  });
};

// Ambil mobil berdasarkan ID
exports.getCarById = (req, res) => {
  const id = req.params.id;
  db.query("SELECT * FROM cars WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ message: "Gagal mengambil data" });
    if (results.length === 0)
      return res.status(404).json({ message: "Mobil tidak ditemukan" });
    res.json(results[0]);
  });
};

// Tambah mobil baru
exports.createCar = (req, res) => {
  const { brand, model, year, price } = req.body;
  db.query(
    "INSERT INTO cars (brand, model, year, price) VALUES (?, ?, ?, ?)",
    [brand, model, year, price],
    (err) => {
      if (err) return res.status(500).json({ message: "Gagal menambah mobil" });
      res.json({ message: "Mobil berhasil ditambahkan" });
    }
  );
};

// Update mobil berdasarkan ID
exports.updateCar = (req, res) => {
  const id = req.params.id;
  const { brand, model, year, price } = req.body;
  db.query(
    "UPDATE cars SET brand=?, model=?, year=?, price=? WHERE id=?",
    [brand, model, year, price, id],
    (err) => {
      if (err)
        return res.status(500).json({ message: "Gagal memperbarui mobil" });
      res.json({ message: "Mobil berhasil diperbarui" });
    }
  );
};

// Hapus mobil berdasarkan ID
exports.deleteCar = (req, res) => {
  const id = req.params.id;
  db.query("DELETE FROM cars WHERE id = ?", [id], (err) => {
    if (err) return res.status(500).json({ message: "Gagal menghapus mobil" });
    res.json({ message: "Mobil berhasil dihapus" });
  });
};
