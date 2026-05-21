const fs = require("fs");

const path = require("path");

const { v4: uuidv4 } = require("uuid");

// json file path
const lostItemsFile = path.join(
  __dirname,
  "../data/lostItems.json"
);

// read data
const readData = () => {
  const data = fs.readFileSync(
    lostItemsFile,
    "utf-8"
  );

  return JSON.parse(data);
};

// write data
const writeData = (data) => {
  fs.writeFileSync(
    lostItemsFile,
    JSON.stringify(data, null, 2)
  );
};

// ================================
// ADD LOST ITEM
// ================================

const addLostItem = (req, res) => {
  try {
    const {
      title,
      description,
      category,
      location,
      date,
      userId
    } = req.body;

    // read old items
    const lostItems = readData();

    // create new item
    const newLostItem = {
      id: uuidv4(),

      title,
      description,
      category,
      location,
      date,
      userId,

      image: req.file
        ? req.file.filename
        : "",

      status: "lost",

      createdAt: new Date()
    };

    // push item
    lostItems.push(newLostItem);

    // save json
    writeData(lostItems);

    res.status(201).json({
      message: "Lost item added successfully",
      item: newLostItem
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to add lost item"
    });
  }
};

// ================================
// GET ALL LOST ITEMS
// ================================

const getLostItems = (req, res) => {
  try {
    const lostItems = readData();

    res.status(200).json(lostItems);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to fetch items"
    });
  }
};

module.exports = {
  addLostItem,
  getLostItems
};