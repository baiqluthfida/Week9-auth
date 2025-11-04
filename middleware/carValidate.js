module.exports = function validateCar(req, res, next) {
  const { brand, model, year, price } = req.body;
  if (!brand || !model || !year || !price) {
    return res.status(400).json({ message: "Semua data wajib diisi!" });
  }
  next();
};
