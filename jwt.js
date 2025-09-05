const jwt = require('jsonwebtoken')


function generateToken(data){
  const token = jwt.sign(data,process.env.JWT_SECRET)
  return token 
}

function jwtMiddleware(req,res,next){
  try {
    const authorization = req.headers.authorization
    if(!authorization){
      res.send('No authorization field')
    }
    const token = req.headers.authorization.split(' ')[1]
    const response = jwt.verify(token,process.env.JWT_SECRET) //throws an error if not verified
    req.userPayload = response
    next()
  } catch (error) {
    res.send('Unauthorized user')
  }
}

module.exports = {generateToken,jwtMiddleware}