const verificaAuth = (req, res, next) => {
    const auth = false;
    if(auth) {
        next()
    } else {
        res.redirect('/');
    }
}

module.exports = verificaAuth;