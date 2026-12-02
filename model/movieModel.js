import sql from "../db/db.js"

export const findAllMovie = async () => {
    return await sql.query('select * from movies')
}

export const findMovieByTitle = async (title) => {
    const request = new sql.Request()
    return await request
        .input('title', sql.VarChar, title)
        .query(`select * from movies
                    where title = @title`)
}

export const findMovieById = async (id) => {
    const request = new sql.Request()
    return await request
        .input('id', sql.Int, id)
        .query(`select * from movies 
                where id = @id`)
}

export const addToDB = async (newMovie) => {
    const request = new sql.Request()

    return await request
        .input('id', sql.Int, newMovie.id)
        .input('title', sql.VarChar, newMovie.title)
        .input('genre', sql.VarChar, newMovie.genre)
        .input('releaseYear', sql.VarChar, newMovie.releaseYear)
        .query(`insert into movies 
                     values(
                     @id,
                     @title,
                     @genre,
                     @releaseYear
                     )`
        )
}

export const updateMovieDB = async (newMovie, id) => {
    const request = new sql.Request()

    return await request
        .input('id', sql.Int, newMovie.id)
        .input('title', sql.VarChar, newMovie.title)
        .input('genre', sql.VarChar, newMovie.genre)
        .input('releaseYear', sql.VarChar, newMovie.releaseYear)
        .input('oldId', sql.Int, id)
        .query(`update movies
                      set id = @id ,
                      title = @title,
                      genre = @genre,
                      releaseYear = @releaseYear
                      where id = @oldId`)
}

export const deleteMovieDB = async (id) => {
    const request = new sql.Request()
    return await request
        .input('id', sql.Int, id)
        .query(`delete from movies
                        where id = @id`)
}