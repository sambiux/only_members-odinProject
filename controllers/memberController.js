const db = require("../db/queries.js");
const dotenv = require("dotenv").config();


function becomeMemberGet(req,res){
    res.render("become-member");
}

async function becomeMemberPost(req,res){

    const { secretCode } = req.body;

    if(secretCode !== process.env.MEMBER_CODE){
        return res.render("become-member",{
            error:"Código incorrecto"
        });
    }

    await db.makeMember(req.user.id);

    res.redirect("/dashboard");
}

module.exports = {
    becomeMemberGet,
    becomeMemberPost
}