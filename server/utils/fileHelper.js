const fs = require("fs");
const path = require("path");

// read JSON file
const readData = (fileName) => {
    const filePath = path.join(__dirname, "../data", fileName);
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data || "[]");
};

// write JSON file
const writeData = (fileName, data) => {
    const filePath = path.join(__dirname, "../data", fileName);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

module.exports = { readData, writeData };