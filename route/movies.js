//ERROR handleing and validation for API dev

// Error handling more of handling failures 
// when we waht to handle error we need to question this to thing those are
/**
 What could go shouth 
 is data provided
 and what type os return the user need to know what happnes
 */

// THERE ARE TWO BIG ERROR CATEGORIES
/**
 1, BUSINESS ERROR /Expected problems.
 ex
=> Movie not found
=> Title missing
=> Wrong id
 2, SYSTEM ERROR /Unexpected problems.
 ex
=> Database offline
=> Network failure
=> SQL crash
 */

// Validation
//Check request data BEFORE touching the database. it is more of checking INPUT 

//first error handinling tool try{}catch(){}block this mean that try the code is something goes south halt what you doing and jump right to the catch block we use this block for system error / for the unexpected one

// and about the business error mostly if close

/*
Cheat Sheet

INPUT WRONG?
↓
Validation

SYSTEM BROKE?
↓
Error Handling
*/

// 3. Parameterized Queries:- this is for prventhing SQL injection
// the big idea is that the SQL and the user input stay separeted  User input should be treated as DATA That's the entire reason parameterized queries exist. 

/* 
FORM THIS 
`select * from movies
 where title = '${title}'`

 SQL String
      +
User Input
      =
One giant command

 TO THIS
 Take user input and paste it into SQL
 what they do 
 Send SQL separately
Send user data separately

SQL Command
      +
Parameters
      =
Safe execution

select * from movies
where title = @title 

the @title tell the sql to hold place it is likepalce holder then we add the user input to it like separately telling the sql  the value so the data and the sql comand travel separately

the syntax 
ther is a library SQL.reuest() this is apacke that carries value to SQL server safely

EX instead of this 
const title = req.query.title

await sql.query(`
    select * from movies
    where title = '${title}'
`)

we can do this

const title = req.query.title

const result = await sql
    .request()
    .input('title', sql.VarChar, title)
    .query(`
        select * from movies
        where title = @title
    `)


    .input('title', sql.VarChar, title) this mean 
Create a parameter named "title"
Type = VarChar
Value = whatever the user typed

where title = @title this mean
Use the parameter called title here.

this code become hard to maintain so i need somthing that is MVC 
M=model  reponsible for database
ex
Get movie
Create movie
Update movie
Delete movie

V = view

this is most of the time static file like html css or react 
for web application

C = controller
responsibe for  
Request Logic
Validation
Responses
Calling Models
this is more of the place where specfic function placed

in gerenral MVC is for modularity like to make everything in the system to have exactly one main job

MVC Mental Model

Route
only Knows the method and the url that it 
URL
GET
POST
PUT
DELETE

Controller
know
Validation
Error Handling
Request Logic
Response Logic

Model
Knows:
SQL
Database
Queries
mssql
 
MVC is all about Responsibility Separation
 */

import express from "express";
import { getAllMovie } from "../controller/movieController.js";
import { getMovieByTitle } from "../controller/movieController.js";
import { getMovieById } from "../controller/movieController.js";
import { addNewMovies } from "../controller/movieController.js";
import { upadteMovie } from "../controller/movieController.js";
import { deleteMovie } from "../controller/movieController.js";
import verifyJWTToken from "../middleware/jwtVerfication.js";
import authorizationVerfication from "../middleware/authorizationVerifaction.js";

const route = express.Router()

route.get('/', getAllMovie)

route.get('/search', getMovieByTitle)

route.get('/:id', authorizationVerfication,getMovieById)

route.post('/', verifyJWTToken, authorizationVerfication, addNewMovies)

route.put('/', verifyJWTToken, authorizationVerfication, upadteMovie)
 
route.delete('/', verifyJWTToken, authorizationVerfication,deleteMovie)

export default route



//      => {
//     try {
//         const result = await sql.query('select * from movies')
//         res.json(result)
//     }

//     catch (err) {
//         console.log(err)
//         res.json({
//             message: 'Server issue'
//         })
//     }
// })

// async (req, res) => {

//     try {
//         const title = req.query.title

//         if (!title) {
//             return res.json({
//                 message: ` title didn't provided`
//             })
//         }
//         const result = await sql.request()
//             .input('title', sql.VarChar, title)
//             .query(`select * from movies
//                     where title = @title`)

//         res.json(result)
//     }
//     catch (err) {
//         console.log(err)
//         res.json({
//             message: 'Server issue'
//         })
//     }
// })


//     async (req, res) => {
//     try {
//         const movieId = Number(req.params.id)

//         if (isNaN(movieId)) {
//             return res.json({
//                 message: 'invalid movie id'
//             })
//         }

//         const result = await sql
//             .request()
//             .input('id', sql.Int, movieId)
//             .query(`select * from movies 
//                               where id = @id`)

//         if (result.recordset.length === 0) {
//             return res.json({
//                 message: 'movie not found'
//             })
//         }
//         res.json(result)
//     } catch (err) {
//         console.log(err)
//         res.json({
//             message: 'databse error'
//         })
//     }

// })

//     async (req, res) => {

//     try {

//         const reqbody = req.body

//         if (!reqbody) {
//             return res.json({
//                 message: 'no data provide'
//             })
//         }

//         else if (!reqbody.id) {
//             return res.json({
//                 message: 'invalid id'
//             })
//         }

//         else if (!reqbody.title) {
//             return res.json({
//                 message: 'Title missing'
//             })
//         }

//         else if (!reqbody.genre) {
//             return res.json({
//                 message: 'Genre missing'
//             })
//         }

//         else if (!reqbody.releaseYear) {
//             return res.json({
//                 message: 'releaseYear missing'
//             })
//         }

//         const newMovie = {
//             id: reqbody.id,
//             title: reqbody.title,
//             genre: reqbody.genre,
//             releaseYear: reqbody.releaseYear
//         }

//         await sql
//             .request()
//             .input('id', sql.Int, newMovie.id)
//             .input('title', sql.VarChar, newMovie.title)
//             .input('genre', sql.VarChar, newMovie.genre)
//             .input('releaseYear', sql.VarChar, newMovie.releaseYear)
//             .query(`insert into movies 
//                      values(
//                      @id,
//                      @title,
//                      @genre,
//                      @releaseYear
//                      )`
//             )

//         res.json({
//             message: "movie added successfully"
//         })
//     }
//     catch (err) {
//         console.log(err)
//         res.json({
//             message: 'Server issue'
//         })

//     }
// })

//    async (req, res) => {
//     try {
//         const id = Number(req.query.id)
//         const reqbody = req.body
//         if (isNaN(id)) {
//             return res.json({
//                 message: 'invalid movie id'
//             })
//         }
//         // i didn this b/c the may what to cahnge one thing so that is // but i need conditon to handle the noncahngeable thing stay nonchnageable for now i have no clue but i will figeu it aout
//         if (!reqbody) {
//             return res.json({
//                 message: 'no data provide'
//             })
//         }

//         const newMovie = {
//             id: reqbody.id,
//             title: reqbody.title,
//             genre: reqbody.genre,
//             releaseYear: reqbody.releaseYear
//         }

//         const result = await sql
//             .request()
//             .input('id', sql.Int, newMovie.id)
//             .input('title', sql.VarChar, newMovie.title)
//             .input('genre', sql.VarChar, newMovie.genre)
//             .input('releaseYear', sql.VarChar, newMovie.releaseYear)
//             .input('oldId', sql.Int, id)
//             .query(`update movies
//                     set id = @id ,
//                     title = @title,
//                     genre = @genre,
//                     releaseYear = @releaseYear
//                     where id = @oldId`)

//         if (result.rowsAffected[0] === 0) {
//             return res.json({
//                 message: 'movie not found'
//             })
//         }

//         res.json({
//             message: "movie updated successfully"
//         })
//     }
//     catch (err) {
//         console.log(err)
//         res.json({
//             message: 'Server issue'
//         })
//     }
// })

    
//     async (req, res) => {

//     try {
//         const id = Number(req.query.id)

//         if (isNaN(id)) {
//             return res.json({
//                 message: 'invalid movie id'
//             })
//         }

//         const result = await sql
//             .request()
//             .input('id', sql.Int, id)
//             .query(`delete from movies
//                       where id = @id`)



//         if (result.rowsAffected[0] === 0) {
//             return res.json({
//                 message: 'movie not found'
//             })
//         }

//         res.json({
//             message: "movie deleted successfully",
//         })
//     } catch (err) {
//         console.log(err)
//         res.json({
//             message: 'Server issue'
//         })
//     }
// })