const bcrypt = require('bcrypt');
const User = require('../models/user')

exports.showIndex = (req, res, next) => {
    res.render('index')
}

exports.showPageSignUp = (req, res, next) => {
    res.render('signUp')
}
 
exports.signup = async (req, res, next) => {
    const {username, email, password} = req.body;
    const passwordHashed = await bcrypt.hash(password, 10);
    const user = new User(username, email, passwordHashed);
    try {
        await user.create();
        res.redirect('/');
    } catch (error) {
        console.log(error);
        res.redirect('/signup');
    }
}

exports.login = async (req, res, next) => {
    const {email, password} = req.body;
    const user = await User.findOne({email, password});
    try {
        if(user) {
            req.session.user = user
            return res.redirect('/members')
        };
        return res.redirect('/');
    } catch (error) {
        console.log(error);
        res.redirect('/');
    }
}

exports.logout = (req, res, next) => {
    req.session.destroy((erro) => {
        if(erro) {
            console.log(erro)
        }
        res.redirect('/');
    });
}

exports.showMembersPage = (req, res) => {
    res.render('members')
}

exports.get404Page = (req, res, next) => {
    res.status(404).render('404')
}