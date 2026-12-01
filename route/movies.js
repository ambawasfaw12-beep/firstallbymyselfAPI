import express from "express";
import sql from "../db/db.js";

const route = express.Router()

route.get('/', async (_, res) => {
    res.json(await sql.query('select * from movies'))
})

route.get('/search', async (req, res) => {
    const title = req.query.title
    res.json(await sql.query(`select * from movies
                             where title = '${title}'`))
})

route.get('/:id', async (req, res) => {
    const movieId = Number(req.params.id)
    res.json(await sql.query(`select * from movies 
                              where id = ${movieId}`))
})

route.post('/', async (req, res) => {
    const reqbody = req.body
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
})

route.put('/', async (req, res) => {
    const id = Number(req.query.id)
    const reqbody = req.body
    const newMovie = {
        id: reqbody.id,
        title: reqbody.title,
        genre: reqbody.genre,
        releaseYear: reqbody.releaseYear
    }

    await sql.query(`update movies
                    set id = '${newMovie.id}' ,
                    title = '${newMovie.title}',
                    genre = '${newMovie.genre}',
                    releaseYear = '${newMovie.releaseYear}'
                    where id = ${id}`)

    res.json({
        message: "movie updated successfully"
    })
})

route.delete('/', async (req, res) => {
    const id = Number(req.query.id)

    await sql.query(`delete FROM movies
                      where id = ${id}`)

    res.json({
        message: "movie deleted successfully"
    })
})

export default route