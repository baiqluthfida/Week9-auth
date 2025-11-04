const db = require("../config/db.js");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

//validasi input - pastikan username dan password ada
exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "Username and password are required",
      });
    }

    //cek apakah username sudah ada di database
    const [existingUsers] = await db.query(
      "SELECT * FROM users WHERE username = ?",
      [username]
    );
    if (existingUsers.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Username already exists",
      });
    }

    //hash password dengan bcrypt (salt rounds = 10)
    const hashedPassword = bcrypt.hashSync(password, 10);

    //insert user baru ke database
    const [result] = await db.query(
      "INSERT INTO users (username, password) VALUES (?, ?)",
      [username, hashedPassword]
    );

    //response
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        id: result.insertId,
        username,
      },
    });
  } catch (error) {
    //handle error
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

exports.login = async (req, res) => {
  try {
    //ambil username dan password dari request body
    const { username, password } = req.body;

    //validasi input - pastikan username dan passoword ada
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "Username and password are required",
      });
    }

    //cari user berdasarkan username
    const [result] = await db.query("SELECT * FROM users WHERE username = ?", [
      username,
    ]);
    const user = result[0];

    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({
        success: false,
        message: "Invalid username or password",
      });
    }

    //generate JWT token dengan payload user info
    const token = jwt.sign(
      {
        id: user.id, //payload
        username: user.username,
      },
      process.env.JWT_SECRET, //secret key
      {
        expiresIn: "1h", //token berlaku 1 jam
      }
    );

    //respon sukses dengan token
    res.json({
      success: true,
      message: "User logged in successfully",
      token,
    });
  } catch (error) {
    //handle error
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
