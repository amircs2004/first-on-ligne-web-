const express = require('express');
const router = express.Router();
const addition = require('../controllers/addition');

router.get('/hello', (req, res) => {
    res.send("Salut ! La mise à jour en direct fonctionne 🚀");
});

router.post('/add' , addition)