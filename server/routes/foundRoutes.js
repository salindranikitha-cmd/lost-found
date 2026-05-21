const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const {
  addFoundItem,
  getFoundItems
} = require("../controllers/foundController");

// add found item
router.post(
  "/add",
  upload.single("image"),
  addFoundItem
);

// get all found items
router.get(
  "/all",
  getFoundItems
);

module.exports = router;