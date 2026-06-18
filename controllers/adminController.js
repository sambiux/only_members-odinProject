const db = require("../db/queries.js")

async function adminDashboardGet(req, res) {
    const mensajes = await db.getAllMessagesAdmin();
    console.log(mensajes);
    
    res.render("dashboardAdmin", {
        user: req.user,
        mensajes
    });
}

async function deleteMessagePost(req,res){

    const id = req.params.id;

    await db.deleteMessage(id);

    res.redirect("/admin");

}

module.exports = {
    adminDashboardGet,
    deleteMessagePost
}