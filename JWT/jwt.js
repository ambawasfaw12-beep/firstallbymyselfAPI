/*
so i get it now so what JWT is user log in right so now user is inside the system actively using it id  didn't leav right and it ask to get all movie in our system case right so the first thing sever do is how the fuck is this guy to do this thing b/c the login thing is ended and so JWT sove this right and alos for many user in the system when one of the user do some thing the sever need to show that thing to the the action preforemer not to all the users right it need a way to do that that is where the JWT come in and also when user register in the site and the login and left the site the system need to remmeber him when he is back and that also the JWT purpose right

the first one it the main thing it solve while the user in the system thing 

Authentication
=
Who are you?

JWT = Special ID Card
=
Prove it.
*/

//JWT is not for logging in.
//JWT is for staying logged in.

import dotenv from "dotenv"
import jwt from "jsonwebtoken"
dotenv.config()

// don't touch it b/c if just work i didn't understnd it
export const getToken = (id, email, role) => {
    const token = jwt.sign(
        { id, email, role},
        process.env.JWT_SECRET
    )

    return token
}