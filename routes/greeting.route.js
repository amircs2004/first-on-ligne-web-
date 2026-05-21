const express = require('express');
const router = express.Router();
const {
    sayHi , 
    sayBye
} = require('../controllers/greeting')

router.get('/Hi/:name' , sayHi)
router.get('/Bye/:name' , sayBye)

module.exports = router;