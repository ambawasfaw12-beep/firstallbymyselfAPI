//import { loignUserIn } from "../model/loginModel.js"
import { getUserByEmailAndPassword } from "../model/loginModel.js"
import { getToken } from "../JWT/jwt.js"

export const loginUser = async (req, res) => {
    try {
        const reqbody = req.body

        if (!reqbody.username) {
            return res.json({
                message: 'Username missing'
            })
        }

        else if (!reqbody.email) {
            return res.json({
                message: 'Email missing'
            })
        }

        else if (!reqbody.password) {
            return res.json({
                message: 'Password missing'
            })
        }

        else if (!reqbody.role) {
            return res.json({
                message: 'Role missing'
            })
        }

        const logingUser = await getUserByEmailAndPassword(reqbody.email, reqbody.password)

        const logeduser = logingUser.recordset

        if (logeduser.length === 0) {
            return res.json({
                message: 'Invalid email or password'
            })
        }

        else {

            const jwtToken = getToken(logeduser[0].id, logeduser[0].email, logeduser[0].role)
            res.json({
                token: jwtToken
            })
        }

    }

    catch (err) {
        console.log(err)
        res.json({
            message: 'Server error'
        })
    }
}