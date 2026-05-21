const express = require('express');
const router = express.Router();
const {addition ,division ,multiplication , substract , expo} = require('../controllers/addition');

// GET route to quickly verify the server is responding
router.get('/hello', (req, res) => {
    res.send("Salut ! La mise à jour en direct fonctionne 🚀");
});

// POST route to handle the calculation logic
router.get('/add/:x/:y' , addition)
router.get('/divide/:x/:y' , division)
router.get('/multi/:x/:y' , multiplication)
router.get('/substract/:x/:y' , substract)
router.get('/exp/:x' , expo)

module.exports = router;