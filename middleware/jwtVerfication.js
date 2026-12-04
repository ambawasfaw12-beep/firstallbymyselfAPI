/*
it need to return the message unauthorized so  what i need to do now is get the token to my middle ware i think this will be sent by req,body right then if there is no toke i will reter this{   "message":"Unauthorized"} and it there is i will call next() and i will use this middle ware in ised the moveroute modulw b/c that is were the data is geting added or deleted right and update i will use it in those route in the movie

the JWTToken sent by the header not the req.body b/c is it send by body there will be some route that can't acces it b/c they don't have body

for example get and delete

Authorization: Bearer eyJhbGciOiJIUzI1Ni... in this form
so we use  Bracket notatio to acces it
Bracket notation is more flexible because the key can be a string, variable, or expression.
*/

import JWT from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()

const verifyJWTToken = (req, res, next) => {

    // Extract token from header
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]; // Remove 'Bearer '

    if (!token) {
        return res.json({
            message: "Unauthorized"
        })
    }

    JWT.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.json({ message: 'Invalid or expired token' })
        }
        //now every router after middleware can access it
        req.user = decoded
        next()

    })
}

export default verifyJWTToken

// fixing the git sending email