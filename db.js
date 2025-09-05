const mongoose = require('mongoose')

mongoose.connect('mongodb://localhost:27017/voting-app')

const db = mongoose.connection
db.on('connected',()=>{
console.log('Connected to mongoDb server')
})
db.on('disconnected',()=>{
console.log('disconnected from mongoDb server')
})
db.on('error',(err)=>{
console.log('Error : ',err)
})

module.exports = db