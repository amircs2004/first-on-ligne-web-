const express = require('express');
const router = express.Router();
const addition = require('../controllers/addition');

router.post('/add' , addition)