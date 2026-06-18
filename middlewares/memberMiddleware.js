function isMember(req,res,next){

    if(!req.user.es_miembro){

        return res.redirect("/become-member");

    }

    next();

}

module.exports = {
    isMember
}