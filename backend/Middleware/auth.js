module.exports = (req,res,next)=> { // next fonction callback
const authHeader = req.headers.authorization;
const secret = process.env.AccessTokenKey;
const jwt = require('jsonwebtoken');
if (!authHeader) 
{
    return res.status(401).json({message:"token not found"});
}
const token = authHeader.split(' ') [1];                                 //pour enlever l'espace entre Bearer et "token"
console.log (token);
try {
    const decoded = jwt.verify(token,secret) // secret signature numérique
    req.user = decoded
    console.log(decoded)
    next()

} catch (error) {
    return res.status(403).json({message: " not authorized"})
}

}
