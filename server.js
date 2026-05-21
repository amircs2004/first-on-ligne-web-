require('dotenv').config();
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const app = express()
app.use(cors())
app.use(express.json())
const port = process.env.PORT || 5000
const addRoute = require('./routes/add.route')
const greetingRoute = require('./routes/greeting.route')
app.use('/api' , addRoute)
app.use('/api' , greetingRoute)


app.listen(port , ()=>{
    console.log('initial start '); 
} )

module.exports = app;