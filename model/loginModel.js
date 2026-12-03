import sql from "../db/db.js";

export const getUserByEmailAndPassword = async (email, password) => {
    const request = new sql.Request()
    return await request
        .input('email', sql.VarChar, email)
        .input('password', sql.VarChar, password)
        .query(`
             select * from  users
             where email = @email and password = @password 

                `)
}

// export const loignUserIn = async () => {
//     const request = new sql.Request()

// } 