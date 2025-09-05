const express = require('express')
const router = express.Router()
const User = require('../models/User')
const {generateToken,jwtMiddleware} = require('../jwt')


router.post('/signup',async(req,res)=>{
  try {
    const userData = req.body
    
    const user1 = new User(userData)
    
    const savedPerson = await user1.save()

   const token = generateToken({
      id: savedPerson.id ,
    })
    res.status(200).json({savedPerson,token})
    
  } catch (error) {
    res.status(404).send(error)
  }


})

router.post('/login',async(req,res)=>{
  try {
    const aadharNo = req.body.aadharNo
    const password = req.body.password

    if(!aadharNo || !password){
      return res.send("Enter aadhar nuber and password correctly")
    }
    
    const response = await User.findOne({aadharNo})
    if(!response || !User.comparePassword(password)){
      return res.status(401).send('User not found')
    }
    const token = generateToken({
      id: response.id,
    })
    res.status(200).json({response,token})
  } catch (error) {
    res.status(400).send('Server error')
  }
 
})

router.get('/profile',jwtMiddleware,async(req,res)=>{
try {
  
  const data = req.userPayload
  const userId = data.id

  const user = await User.findOne({id : userId})
  res.status(200).send(user)
} catch (error) {
  res.status(404).send('User not found')
  
}
})

router.put('/profile/password',jwtMiddleware,async(req,res)=>{
  try {
  const currentPassword = req.body.currentPassword
  const newPassword =  req.body.newPassword
  const  userId = req.userPayload

  const user = await User.findById(userId)
  if(!await user.comparePassword(currentPassword)){
    return req.send('Enter valid password')
  }
   
  user.password = newPassword
  await  user.save()
    res.status(200).send(response)
  } catch (error) {
    res.status(500).send('Server error')
    
  }
})

module.exports = router