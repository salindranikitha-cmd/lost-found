const { readData, writeData } = require("../utils/fileHelper");

const { v4: uuidv4 } = require("uuid");

// ADD FOUND ITEM
const addFoundItem = (req, res) => {

    try {

        const {
            title,
            description,
            category,
            location,
            date,
            userId
        } = req.body;

        // validation
        if (
            !title ||
            !description ||
            !category ||
            !location ||
            !date ||
            !userId
        ) {

            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });

        }

        // read existing found items
        const foundItems =
            readData("foundItems.json");

        // new found item
        const newFoundItem = {

            id: uuidv4(),

            title,
            description,
            category,
            location,
            date,
            userId,

            // uploaded image
            image: req.file
                ? req.file.filename
                : "",

            status: "found",

            createdAt: new Date()

        };

        // save item
        foundItems.push(newFoundItem);

        writeData(
            "foundItems.json",
            foundItems
        );

        res.status(201).json({

            success: true,

            message:
                "Found item added successfully",

            item: newFoundItem

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// GET ALL FOUND ITEMS
const getFoundItems = (req, res) => {

    try {

        const foundItems =
            readData("foundItems.json");

        res.status(200).json({

            success: true,

            total: foundItems.length,

            items: foundItems

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

module.exports = {

    addFoundItem,

    getFoundItems

};