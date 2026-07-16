const express = require('express');
const router = express.Router();
const Product = require('../models/product');

let products = [];

router.get('/', (req, res) => {
    res.status(200).json(products);
});

router.post('/', (req, res) => {
    const { name, descr, price } = req.body;

    const newProduct = new Product(
        products.length + 1,
        name,
        descr,
        price,
        new Date()
    );

    products.push(newProduct);

    res.status(201).json(newProduct);
});

router.get('/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    res.status(200).json(product);
});


router.put('/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    const { name, descr, price } = req.body;

    if (name !== undefined) {
        product.name = name;
    }

    if (descr !== undefined) {
        product.descr = descr;
    }

    if (price !== undefined) {
        product.price = price;
    }

    res.status(200).json(product);
});

router.delete('/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    products.splice(index, 1);

    res.status(200).json({
        message: 'Product deleted successfully'
    });
});


module.exports = router;