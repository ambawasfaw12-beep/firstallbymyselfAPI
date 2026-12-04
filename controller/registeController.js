import { registerUserDB } from "../model/registerModle.js"
import { findUserByEmail } from "../model/registerModle.js"

export const registerUser = async (req, res) => {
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

    const newUser = {
      id: reqbody.id,
      username: reqbody.username,
      email: reqbody.email,
      password: reqbody.password,
      role: reqbody.role
    }
    const allUsers = await findUserByEmail(reqbody.email)
    if (allUsers.recordset.length === 0) {

      const result = await registerUserDB(newUser)
      if (result.rowsAffected[0] === 1) {
        res.json({
          message: "Registed successfully"
        })
      }

      else {
        res.json({
          message: "Registed unsuccessfully"
        })
      }
    }
    else {
      res.json({
        message: "Email already exists"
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