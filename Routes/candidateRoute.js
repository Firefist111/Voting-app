const express = require('express')
const router = express.Router()
const Candidate = require('../models/candidate')
const {generateToken,jwtMiddleware} = require('../jwt')
const User = require('../models/User')


async function checkAdmin(userId){
try {

  const person = await User.findById(userId)
 
  const response = person.role === "admin"
  return response
} catch (error) {
  return false
}
}

router.post('/',jwtMiddleware,async(req,res)=>{
  try {
    const userId = req.userPayload.id
  
    if(!(await checkAdmin(userId))){
    
      return res.status(401).send("Only admin allowed")
    }
    
  

    const userData = req.body
    
    const candidate1 = new Candidate(userData)
    
    const savedCandidate = await candidate1.save()

   
    res.status(200).json({savedCandidate})
    
  } catch (error) {
    res.status(404).send(error)
  }
})



router.put('/:candidateId',jwtMiddleware,async(req,res)=>{
  try {

  const newPassword =  req.body.newPassword
  const  candidateId = req.params.candidateId

   const userId = req.userPayload.id
    if(!checkAdmin(userId)){
      return res.status(401).send("Only admin allowed")
    }

  const candidate = await Candidate.findById(candidateId)

  candidate.password = newPassword
  await  candidate.save()
    res.status(200).send(candidate)
  } catch (error) {
    res.status(500).send('Server error')
    
  }
})

router.delete('/:candidateId',jwtMiddleware,async(req,res)=>{
  try {
    const userId = req.userPayload.id
     if(!checkAdmin(userId)){
      return res.status(401).send("Only admin allowed")
    }
    const candidateId = req.params.candidateId
    const response =await Candidate.findByIdAndDelete(candidateId)
    if(!response){
      return res.send('Candidate not found')
    }
    res.status(200).send("Candidate deleted successfully")
  } catch (error) {
    res.status(500).send('Internal serval error')
  }
})

router.post('/vote/:candidateId',jwtMiddleware,async(req,res)=>{{
  try {
    const candidateId = req.params.candidateId
    const candidate = await Candidate.findById(candidateId)
    const userId = req.userPayload.id

    const user = await User.findById(userId)

    if(user.role === 'Admin'){
      return res.send('Admin cannot vote')
    }
    if(user.isVoted === true){
      return res.send('user cannot vote again')
    }
    candidate.votes.push({user : userId})
    candidate.voteCount ++;
    await candidate.save()
    user.isVoted = true
    await user.save()
    res.send('Your vote is done')
  } catch (error) {
    res.status(500).send('Internal server error')
  }
}})


router.get('/voteCount',jwtMiddleware,async(req,res)=>{
  try {
    const candidate = await Candidate.find().sort({voteCount : 'desc'})
    const response = candidate.map((elem)=>{
      return {
        party : elem.party,
        voteCount : elem.voteCount
      }
    })
    res.status(200).json(response)
  } catch (error) {
    res.status(500).send('Internal server error')
    
  }
})

router.get('/candidates',jwtMiddleware,async(req,res)=>{
  try {
    const candidates = await Candidate.find()
    const response = candidates.map((elem)=>{
      return elem.name
    })
    res.status(200).json(response)
  } catch (error) {
    res.status(500).send('Internal server error')
    
  }
})
module.exports = router