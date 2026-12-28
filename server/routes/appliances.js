const express = require("express");
const Appliance = require("../models/Appliance");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// ==========================================
// GET ALL APPLIANCES
// ==========================================

router.get("/", authMiddleware, async (req, res) => {
  try {
    const appliances = await Appliance.find({
      user: req.user.id,
    });

    res.json(appliances);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch appliances",
      error: error.message,
    });
  }
});

// ==========================================
// ADD APPLIANCE
// ==========================================

router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      name,
      category,
      power,
      hoursPerDay,
      daysPerMonth,
      status,
    } = req.body;

    if (
      !name ||
      !category ||
      !power ||
      !hoursPerDay
    ) {
      return res.status(400).json({
        message: "Please provide all appliance details",
      });
    }

    const appliance = new Appliance({
      user: req.user.id,
      name,
      category,
      power,
      hoursPerDay,
      daysPerMonth: daysPerMonth || 30,
      status: status || "OFF",
    });

    await appliance.save();

    res.status(201).json({
      message: "Appliance added successfully",
      appliance,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add appliance",
      error: error.message,
    });
  }
});

// ==========================================
// UPDATE APPLIANCE
// ==========================================

router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const appliance = await Appliance.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      req.body,
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!appliance) {
      return res.status(404).json({
        message: "Appliance not found",
      });
    }

    res.json({
      message: "Appliance updated successfully",
      appliance,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update appliance",
      error: error.message,
    });
  }
});

// ==========================================
// DELETE APPLIANCE
// ==========================================

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const appliance = await Appliance.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!appliance) {
      return res.status(404).json({
        message: "Appliance not found",
      });
    }

    res.json({
      message: "Appliance deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete appliance",
      error: error.message,
    });
  }
});

module.exports = router;
