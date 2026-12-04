import sql from "../db/db.js"

export const findUserByEmail = async(email)=>{
    const request = new sql.Request()

 return await request
          .input('email', sql.VarChar, email)
          .query(`
             select * from  users
             where email = @email
            `)
}

export const registerUserDB = async (newUser) => {
    const request = new sql.Request()
    return await request
        .input('id', sql.Int, newUser.id)
        .input('username', sql.VarChar, newUser.username)
        .input('email', sql.VarChar, newUser.email)
        .input('password', sql.VarChar, newUser.password)
        .input('role', sql.VarChar, newUser.role)
        .query(`insert into users
                values(
                @id,
                @username,
                @email,
                @password,
                @role
                )      
            `)
}