const db = require("../db/queries");
const bcrypt = require("bcryptjs");


async function home(req, res) {
    const mensajes = await db.getMessageAndUsername();
    console.log(mensajes);
    
    res.render("index", {
        user: req.user,
        mensajes: mensajes
  
    });
}


function registerGet(req, res) {
    res.render("registro");
}

function loginGet(req, res) {
    const error = req.session.messages
        ? req.session.messages[0]
        : null;

    req.session.messages = [];

    res.render("login", {
        error,
    });
}

function logout(req,res,next){

    req.logout((err)=>{

        if(err){

            return next(err);

        }

        res.redirect("/");

    });

}


async function registerPost(req, res, next) {
    try {

        const {firstName,lastName,email,password} = req.body;


        const hashedPassword = await bcrypt.hash(password, 10);


        await db.createUser(
            firstName,
            lastName,
            email,
            hashedPassword
        );


        res.redirect("/");

    } catch (err) {
        next(err);
    }
}

module.exports = {
    home,
    registerGet,
    registerPost,
    loginGet,
    logout
};