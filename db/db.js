import dotevn from 'dotenv'
import sql from 'mssql'

dotevn.config()

const config = {
    server: process.env.DB_SERVER,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_DATABASE,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    options: {
        trustServerCertificate: true,
        encrypt: false
    }
}

export const connectDB = async () => {
    try {
        await sql.connect(config)
        console.log("DB is connected")
    } catch (err) {
        console.error(err)
    }
}

export default sql