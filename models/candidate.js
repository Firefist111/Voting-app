const mongoose = require('mongoose')

const candidateSchema = mongoose.Schema({
  name :{
    type : String,
    required : true
  },
  party :{
    type : String,
    required : true

  },
  age:{
    type : Number,
    required : true

  },
  votes : [
    {
      user:{
        type: mongoose.Schema.Types.ObjectId,//user that voted id
        ref : 'User',
        required : true
      },
      votedAt :{
        type : Date,
        default : Date.now()
      }
    }
  ],
  voteCount : {
    type : Number,
    required: true
  }
})

candidateSchema.pre('save',async function(next){
   const candidate = this;
   if(!candidate.isModified('password')){ //returns true or false 
    return next()
   }
   try {
    
    const salt = await bcrypt.genSalt(10)

    const hashPassword = await bcrypt.hash(candidate.password,salt)
    candidate.password = hashPassword

    next()
   } catch (error) {
    return next(error)
   }
})

candidateSchema.methods.comparePassword = async function(userPassword) {
  try {
    const response = await bcrypt.compare(userPassword,this.password)  //return true or false
    return response
  } catch (error) {
    throw error
  }
}

const Candidate = mongoose.model('Candidate',candidateSchema)


module.exports = Candidate