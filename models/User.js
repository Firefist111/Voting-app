const mongoose = require('mongoose')
const bcrypt = require('bcrypt');
const userSchema = mongoose.Schema({
  name :{
    type : String,
    required : true
  },
  age  :{
    type : Number,
    required : true
  },
  email :{
    type : String
  },
  mobileNo :{
    type : Number,
  },
  aadharNo :{
    type : Number,
   required : true
  },
  password:{
    type : String,
   required : true
  },
  role:{
    type:String,
    enum :["voter","admin"],
    default : 'voter'
  },
  isVoted:{
    type : Boolean,
    required :true
  }


})
//triggered automatically before saving
userSchema.pre('save',async function(next){
   const user = this;
   if(!user.isModified('password')){ //returns true or false 
    return next()
   }
   try {
    
    const salt = await bcrypt.genSalt(10)

    const hashPassword = await bcrypt.hash(user.password,salt)
    user.password = hashPassword

    next()
   } catch (error) {
    return next(error)
   }
})

userSchema.methods.comparePassword = async function(userPassword) {
  try {
    const response = await bcrypt.compare(userPassword,this.password)  //return true or false
    return response
  } catch (error) {
    throw error
  }
}


const User = mongoose.model('User',userSchema)


module.exports = User