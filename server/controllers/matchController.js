const { readData, writeData } = require("../utils/fileHelper");

// MATCH LOST ITEMS WITH FOUND ITEMS
const matchItems = (req, res) => {
  try {
    const lostItems = readData("lostItems.json");
    const foundItems = readData("foundItems.json");

    let matches = [];

    lostItems.forEach((lostItem) => {
      foundItems.forEach((foundItem) => {
        let score = 0;

        if (
          lostItem.title.toLowerCase() ===
          foundItem.title.toLowerCase()
        ) {
          score += 40;
        }

        if (
          lostItem.category.toLowerCase() ===
          foundItem.category.toLowerCase()
        ) {
          score += 30;
        }

        if (
          lostItem.location.toLowerCase() ===
          foundItem.location.toLowerCase()
        ) {
          score += 20;
        }

        if (lostItem.date === foundItem.date) {
          score += 10;
        }

        if (score >= 50) {
          matches.push({
            lostItem,
            foundItem,
            matchScore: score
          });
        }
      });
    });

    res.status(200).json({
      success: true,
      totalMatches: matches.length,
      matches
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// RESOLVE MATCH - DELETE BOTH ITEMS
const resolveMatch = (req, res) => {
  try {
    const { lostId, foundId } = req.params;

    const lostItems = readData("lostItems.json");
    const foundItems = readData("foundItems.json");

    const updatedLostItems = lostItems.filter(
      (item) => item.id !== lostId
    );

    const updatedFoundItems = foundItems.filter(
      (item) => item.id !== foundId
    );

    writeData("lostItems.json", updatedLostItems);
    writeData("foundItems.json", updatedFoundItems);

    res.status(200).json({
      success: true,
      message: "Matched items removed successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  matchItems,
  resolveMatch
};