const express = require("express");
const router = express.Router();
const controller = require("../controllers/farmerController");

router.post("/farmers", controller.register);
router.get("/farmers", controller.getAll);
router.patch("/farmers/:id/status", controller.updateStatus);
router.get("/farmers/:id/status", controller.getStatus);

module.exports = router;
