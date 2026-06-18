const db = require("../db/queries.js");

async function dashboardGet(req, res) {

    let mensajes;

    if (req.user.es_admin) {
    mensajes = await db.getAllMessagesAdmin();
} else {
    mensajes = await db.getAllMessagesById(req.user.id);
}

    res.render("dashboard", {
        user: req.user,
        mensajes
    });

}

function NewMessageGet(req, res){
    res.render("new-message")
}

async function newMessagePost(req, res) {
    const idUser = req.user.id;
    const { contenido } = req.body;

    await db.createMessage(idUser, contenido);

    if (req.user.es_admin) {
        return res.redirect("/admin");
    }

    res.redirect("/dashboard");
}

module.exports = {
    dashboardGet,
    NewMessageGet,
    newMessagePost
}