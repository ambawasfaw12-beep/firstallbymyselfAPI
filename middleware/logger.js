const logger = (req, res, next) =>{
    const timeStap = Date();
    console.log(timeStap) 
    console.log(req.url)
    console.log(req.method)
    next()// to continou to the  next thing
}

export default logger