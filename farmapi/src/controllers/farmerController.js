const farmerService = require("../services/farmerServices");

exports.register = (req, res) => {
  const farmer = farmerService.registerFarmer(req.body);
  res.status(201).json(farmer);
};

exports.getAll = (req, res) => {
  res.json(farmerService.getAllFarmers());
};

exports.updateStatus = (req, res) => {
  const { status } = req.body;
  const farmer = farmerService.updateStatus(req.params.id, status);
  if (!farmer) return res.status(404).json({ message: "Not found" });
  res.json(farmer);
};

exports.getStatus = (req, res) => {
  const farmer = farmerService.getFarmerStatus(req.params.id);
  if (!farmer) return res.status(404).json({ message: "Not found" });
  res.json(farmer);
};
