module.exports = function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Token tidak ditemukan" });

  // contoh validasi token dummy
  try {
    req.user = { id: 1 }; // misal token valid
    next();
  } catch (err) {
    res.status(403).json({ message: "Token tidak valid" });
  }
};
