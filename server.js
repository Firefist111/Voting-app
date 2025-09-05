const express = require('express')
const app = express()
const dotenv = require('dotenv');
dotenv.config();
app.use(express.json())
const db = require('./db')
PORT = process.env.PORT || 3000

const userRoute = require('./Routes/userRoute')
const candidateRoute = require('./Routes/candidateRoute')

app.use('/user',userRoute)
app.use('/candidate',candidateRoute)

app.listen(PORT)
