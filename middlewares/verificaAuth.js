const verificaAuth = (req, res, next) => {
    if(req.session && req.session.user || req.isAuthenticated) {
        next()
    } else {
        res.redirect('/');
    }
}

module.exports = verificaAuth;