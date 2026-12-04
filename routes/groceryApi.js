const express =require('express')
const router = express.Router()
const GroceryList = require('../models/groceryList') 

// requires users to login first 
router.use((req, res, next) => {
    if (!req.session.userID) return res.status(401).json({ message: 'Please log in first' })
    next()
})

// get all lists from the user
router.get('/', async (req, res) => {
    let lists = await GroceryList.find({ owner: req.session.userID })
    res.json(lists)
})

// get one list
router.get('/:id', async (req, res) => {
    let list = await GroceryList.findOne({ _id: req.params.id, owner: req.session.userID })
    res.json(list)
})

// creating a list
router.post('/', async (req, res) => {
    let list = await GroceryList.create({ listTitle: req.body.listTitle, owner: req.session.userID })
    res.json(list)
})

//update a list 
router.put('/:id', async (req, res) => {
    let list = await GroceryList.findOneAndUpdate(
        { _id: req.params.id, owner: req.session.userID },
        { listTitle: req.body.listTitle, listItems: req.body.listItems },
        { new: true }
    )
    res.json(list)
})
// detleting a list
router.delete('/:id', async (req, res) => {
    await GroceryList.findOneAndDelete({ _id: req.params.id, owner: req.session.userID })
    res.json({ message: 'List deleted' })
})

module.exports = router