const express = require("express");
const router = express.Router();
const { calculateCGPA } = require("../utils/msritGrading");

router.post("/msrit", (req, res) => {
  const { subjects } = req.body;

  if (!subjects || !Array.isArray(subjects)) {
    return res.status(400).json({
      error: "Subjects array is required"
    });
  }

  const result = calculateCGPA(subjects);
  res.json(result);
});

module.exports = router;
