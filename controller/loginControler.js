//import { loignUserIn } from "../model/loginModel.js"
import { getUserByEmailAndPassword } from "../model/loginModel.js"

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

        const logingUser = await getUserByEmailAndPassword(reqbody.email, reqbody.password)
        if (logingUser.recordset.length === 0) {
            return res.json({
                message: 'Invalid email or password'
            })
        }

        else {
            res.json({
                message: 'Welcome Back you loged in'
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