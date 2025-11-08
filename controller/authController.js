import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import db from "../config/db.js";

// REGISTER USER
export const register = (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res
      .status(400)
      .json({ message: "Username dan password wajib diisi" });

  const checkUser = "SELECT * FROM users WHERE username = ?";
  db.query(checkUser, [username], (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    if (result.length > 0)
      return res.status(400).json({ message: "Username sudah digunakan" });

    const hashedPassword = bcrypt.hashSync(password, 10);
    const sql = "INSERT INTO users (username, password) VALUES (?, ?)";
    db.query(sql, [username, hashedPassword], (err2) => {
      if (err2) return res.status(500).json({ message: err2.message });
      res.status(201).json({ message: "Registrasi berhasil" });
    });
  });
};

// LOGIN USER
export const login = (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res
      .status(400)
      .json({ message: "Username dan password wajib diisi" });

  const sql = "SELECT * FROM users WHERE username = ?";
  db.query(sql, [username], (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    if (result.length === 0)
      return res.status(400).json({ message: "User tidak ditemukan" });

    const user = result[0];
    const match = bcrypt.compareSync(password, user.password);
    if (!match) return res.status(401).json({ message: "Password salah" });

    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );
    res.json({ message: "Login berhasil", token });
  });
};
