const express = require("express");
const router = express.Router();
const contract = require("../contract");

function clean(obj) {
  return JSON.parse(
    JSON.stringify(obj, (_, v) => (typeof v === "bigint" ? v.toString() : v))
  );
}

// Register property
router.post("/register", async (req, res) => {
  try {
    const { id, location } = req.body;

    const tx = await contract.registerProperty(id, location);
    await tx.wait();

    res.json({ success: true, txHash: tx.hash });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Transfer property
router.post("/transfer", async (req, res) => {
  try {
    const { id, newOwner } = req.body;

    const tx = await contract.transferProperty(id, newOwner);
    await tx.wait();

    res.json({ success: true, txHash: tx.hash });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Get property
router.get("/:id", async (req, res) => {
  try {
    const property = await contract.getProperty(req.params.id);
    res.json(clean(property));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
