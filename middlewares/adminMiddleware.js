function isAdmin(req,res,next){

    if(!req.user.es_admin){
        return res.redirect("/dashboard");
    }

    next();

}

module.exports = {
    isAdmin
}