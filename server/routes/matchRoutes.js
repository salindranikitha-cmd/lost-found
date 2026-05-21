const express = require("express");

const {
  matchItems,
  resolveMatch
} = require("../controllers/matchController");

const router = express.Router();

// get matches
router.get("/", matchItems);

// delete matched lost and found item
router.delete(
  "/resolve/:lostId/:foundId",
  resolveMatch
);

module.exports = router;