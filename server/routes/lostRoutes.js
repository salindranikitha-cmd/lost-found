const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const {
  addLostItem,
  getLostItems
} = require("../controllers/lostController");

// add lost item
router.post(
  "/add",
  upload.single("image"),
  addLostItem
);

// get all lost items
router.get(
  "/",
  getLostItems
);

module.exports = router;