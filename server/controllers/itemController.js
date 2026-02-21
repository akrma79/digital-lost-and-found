const Item = require('../models/Item');

const getItems = async (req, res) => {
    const { keyword, type, category, location } = req.query;
    const query = {};

    if (keyword) {
        query.title = {
            $regex: keyword,
            $options: 'i',
        };
    }

    if (type) {
        query.type = type;
    }

    if (category) {
        query.category = category;
    }

    if (location) {
        query.location = {
            $regex: location,
            $options: 'i',
        };
    }

    const items = await Item.find(query);
    res.json(items);
};

const createItem = async (req, res) => {
    const { title, description, category, location, imageUrl, type } = req.body;

    const item = new Item({
        title,
        description,
        category,
        location,
        imageUrl,
        type,
        userId: req.user._id,
    });

    const createdItem = await item.save();
    res.status(201).json(createdItem);
};

const getItemById = async (req, res) => {
    const item = await Item.findById(req.params.id);

    if (item) {
        res.json(item);
    } else {
        res.status(404).json({ message: 'Item not found' });
    }
};

const updateItem = async (req, res) => {
    const { title, description, category, location, imageUrl, status } = req.body;

    const item = await Item.findById(req.params.id);

    if (item) {
        if (item.userId.toString() !== req.user._id.toString()) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }

        item.title = title || item.title;
        item.description = description || item.description;
        item.category = category || item.category;
        item.location = location || item.location;
        item.imageUrl = imageUrl || item.imageUrl;
        item.status = status || item.status;

        const updatedItem = await item.save();
        res.json(updatedItem);
    } else {
        res.status(404).json({ message: 'Item not found' });
    }
};

const deleteItem = async (req, res) => {
    const item = await Item.findById(req.params.id);

    if (item) {
        if (item.userId.toString() !== req.user._id.toString()) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }

        await item.remove();
        res.json({ message: 'Item removed' });
    } else {
        res.status(404).json({ message: 'Item not found' });
    }
};

module.exports = { getItems, createItem, getItemById, updateItem, deleteItem };
