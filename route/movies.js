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

import express from "express";
import sql from "../db/db.js";

const route = express.Router()

route.get('/', async (_, res) => {
    try {
        const result = await sql.query('select * from movies')
        res.json(result)
    }

    catch (err) {
        console.log(err)
        res.json({
            message: 'Server issue'
        })
    }
})

route.get('/search', async (req, res) => {

    try {
        const title = req.query.title

        if (!title) {
            return res.json({
                message: ` title didn't provided`
            })
        }
        const result = await sql.query(`select * from movies
                             where title = '${title}'`)
        res.json(result)
    }
    catch (err) {
        console.log(err)
        res.json({
            message: 'Server issue'
        })
    }
})

route.get('/:id', async (req, res) => {
    try {
        const movieId = Number(req.params.id)

        if (isNaN(movieId)) {
            return res.json({
                message: 'invalid movie id'
            })
        }

        const result = await sql.query(`select * from movies 
                              where id = ${movieId}`)

        if (result.recordset.length === 0) {
            return res.json({
                message: 'movie not found'
            })
        }
        res.json(result)
    } catch (err) {
        console.log(err)
        res.json({
            message: 'databse error'
        })
    }

})

route.post('/', async (req, res) => {

    try {

        const reqbody = req.body

        if (!reqbody) {
            return res.json({
                message: 'no data provide'
            })
        }

        else if (!reqbody.id) {
            return res.json({
                message: 'invalid id'
            })
        }

        else if (!reqbody.title) {
            return res.json({
                message: 'Title missing'
            })
        }

        else if (!reqbody.genre) {
            return res.json({
                message: 'Genre missing'
            })
        }

        else if (!reqbody.releaseYear) {
            return res.json({
                message: 'releaseYear missing'
            })
        }

        const newMovie = {
            id: reqbody.id,
            title: reqbody.title,
            genre: reqbody.genre,
            releaseYear: reqbody.releaseYear
        }

        await sql.query(`insert into movies 
                     values( 
                    ${newMovie.id}, 
                    '${newMovie.title}', 
                    '${newMovie.genre}', 
                    '${newMovie.releaseYear}'
)`)

        res.json({
            message: "movie added successfully"
        })
    }
    catch (err) {
        console.log(err)
        res.json({
            message: 'Server issue'
        })

    }
})

route.put('/', async (req, res) => {
    try {
        const id = Number(req.query.id)
        const reqbody = req.body
        if (isNaN(id)) {
            return res.json({
                message: 'invalid movie id'
            })
        }
        // i didn this b/c the may what to cahnge one thing so that is // but i need conditon to handle the noncahngeable thing stay nonchnageable for now i have no clue but i will figeu it aout
        if (!reqbody) {
            return res.json({
                message: 'no data provide'
            })
        }

        const newMovie = {
            id: reqbody.id,
            title: reqbody.title,
            genre: reqbody.genre,
            releaseYear: reqbody.releaseYear
        }

        const result = await sql.query(`update movies
                    set id = '${newMovie.id}' ,
                    title = '${newMovie.title}',
                    genre = '${newMovie.genre}',
                    releaseYear = '${newMovie.releaseYear}'
                    where id = ${id}`)

        if (result.rowsAffected[0] === 0) {
            return res.json({
                message: 'movie not found'
            })
        }

        res.json({
            message: "movie updated successfully"
        })
    }
    catch (err) {
        console.log(err)
        res.json({
            message: 'Server issue'
        })
    }
})

route.delete('/', async (req, res) => {

    try {
        const id = Number(req.query.id)

        if (isNaN(id)) {
            return res.json({
                message: 'invalid movie id'
            })
        }

        const result = await sql.query(`delete FROM movies
                      where id = ${id}`)



        if (result.rowsAffected[0] === 0) {
            return res.json({
                message: 'movie not found'
            })
        }

        res.json({
            message: "movie deleted successfully",
        })
    } catch (err) {
        console.log(err)
        res.json({
            message: 'Server issue'
        })
    }
})

export default route