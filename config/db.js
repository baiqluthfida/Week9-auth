import dotenv from "dotenv";
import mysql from "mysql2";

dotenv.config(); // Tambahkan ini

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) console.error("❌ Koneksi database gagal:", err);
  else console.log("✅ Terhubung ke database MySQL");
});

export default db;
