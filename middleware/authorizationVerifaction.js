const authorizationVerfication = (req, res, next) => {
    if (req.user.role === 'admin') {
        next()
    }
    else {
        res.json({
            message: "Forbidden"
        })
    }

}

export default authorizationVerfication