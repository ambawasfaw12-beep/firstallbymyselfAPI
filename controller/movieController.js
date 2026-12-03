import { findAllMovie } from "../model/movieModel.js"
import { findMovieByTitle } from "../model/movieModel.js"
import { findMovieById } from "../model/movieModel.js"
import { addToDB } from "../model/movieModel.js"
import { updateMovieDB } from "../model/movieModel.js"
import { deleteMovieDB } from "../model/movieModel.js"

export const getAllMovie = async (req, res) => {
    try {
        const result = await findAllMovie()
        res.json(result)
    }

    catch (err) {
        console.log(err)
        res.json({
            message: 'Server issue'
        })
    }
}

export const getMovieByTitle = async (req, res) => {
    try {
        const title = req.query.title

        if (!title) {
            return res.json({
                message: ` title didn't provided`
            })
        }

        const result = await findMovieByTitle(title)
        res.json(result)

    }
    catch (err) {
        console.log(err)
        res.json({
            message: 'Server issue'
        })
    }

}

export const getMovieById = async (req, res) => {
    try {
        const movieId = Number(req.params.id)

        if (isNaN(movieId)) {
            return res.json({
                message: 'invalid movie id'
            })
        }

        const result = await findMovieById(movieId)

        if (result.recordset.length === 0) {
            return res.json({
                message: 'movie not found'
            })
        }
        res.json(result)
    }
    catch (err) {
        console.log(err)
        res.json({
            message: 'databse error'
        })
    }
}

export const addNewMovies = async (req, res) => {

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

        const result = await addToDB(newMovie)
        if (result.rowsAffected[0] === 1) {
            res.json({
                message: "movie added successfully"
            })
        } else {
            res.json({
                message: "movie not added "
            })
        }
    }
    catch (err) {
        console.log(err)
        res.json({
            message: 'Server issue'
        })

    }
}

export const upadteMovie = async (req, res) => {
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

        const result = await updateMovieDB(newMovie, id)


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
}

export const deleteMovie = async (req, res) => {
    try {
        const id = Number(req.query.id)

        if (isNaN(id)) {
            return res.json({
                message: 'invalid movie id'
            })
        }

        const result = await deleteMovieDB(id)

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
}