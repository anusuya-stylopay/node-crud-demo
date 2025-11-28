const express = require("express");
const { body, param } = require('express-validator');
const itemsController = require("../controllers/Items-controller");
const router = express.Router();

// Define the mountRoutes function
const mountRoutes = (app) => {
    app.get("/getItems", itemsController.getItems);

    app.post("/create-items", 
        body("name")
            .isString().withMessage("Name must be a string.")
            .notEmpty().withMessage("Name must not be empty."),
        body("price")
            .isInt().withMessage("Price must be a number.")
            .notEmpty().withMessage("Price must not be empty."),
        body("quantity")
            .isNumeric().withMessage("Quantity must be a number.")
            .notEmpty().withMessage("Quantity must not be empty."),
      
        itemsController.createItem
    );
        
    app.put("/update-item/:id",
        body("name")
            .isString().withMessage("Name must be a string.")
            .notEmpty().withMessage("Name must not be empty."),
        body("price")
            .isNumeric().withMessage("Price must be a number.")
            .notEmpty().withMessage("Price must not be empty."),
        body("quantity")
            .isNumeric().withMessage("Quantity must be a number.")
            .notEmpty().withMessage("Quantity must not be empty."),
        itemsController.updateItem
    );

    app.delete("/delete-item/:id",
        param("id")
        .notEmpty().withMessage("Id must not be empty."),
        itemsController.deleteItem
    );
};

// Export the mountRoutes function
exports.mountRoutes = mountRoutes;
