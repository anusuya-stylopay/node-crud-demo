const items = require("../utils/items");
const { validationResult } = require('express-validator');

if (!Array.isArray(items)) {
    throw new Error("Expected items to be an array");
}

exports.getItems = (req, res) => {
    res.send({ "AllItems": items });
};

exports.createItem = (req, res) => {
    try{
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
    const { name, price, quantity } = req.body;

    const updatedData = {
        id: items.length + 1,
        name, 
        price,
        quantity
    };
    items.push(updatedData);
    res.send({ "message": "Item is created successfully!" });
    }catch(error){
        console.log(error)
    }
   
};

exports.updateItem = (req, res) => {
    try{
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
    const itemId = req.params.id;

    const { name, price, quantity } = req.body;

    const availItem = items.find(item => item.id === Number(itemId));
    if (!availItem) {
        return res.status(404).send({ "message": "Item Not found!" });
    }

    const itemIndex = items.findIndex(item => item.id === Number(itemId));

    items[itemIndex] = {
        id: availItem.id,
        name: name || availItem.name, 
        price: price || availItem.price,
        quantity: quantity || availItem.quantity
    };

    res.send({ "message": "Item updated successfully!" });
    } catch(error){
    console.log(error);
    }
};

exports.deleteItem = (req, res) => {
    try{
        const itemId = req.params.id;

        const availItem = items.find(item => item.id === Number(itemId));
        if (!availItem) {
            return res.status(404).send({ "message": "Item Not found!" });
        }
    
        const itemIndex = items.findIndex(item => item.id === Number(itemId));
    
       items.splice(itemIndex, 1);
       res.send({"message": "Item Deleted Succesfully!"});
    }catch(error){
        console.log(error)
    }
};
