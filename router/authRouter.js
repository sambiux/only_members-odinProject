const express = require("express");

const authrouter = express.Router();

const authController = require("../controllers/authController.js");

const dashboardController = require("../controllers/dashboardController.js");

const memberController = require("../controllers/memberController.js")

const validationController = require("../middlewares/validationController.js");

const adminController= require("../controllers/adminController.js")


/*imports middlewares*/

const authMiddleware = require("../middlewares/authMiddleware");
const memberMiddleware = require("../middlewares/memberMiddleware.js");
const adminMiddleware = require("../middlewares/adminMiddleware.js");

/*import passport */
const passport = require("../passport/passport.js")

authrouter.get("/", authController.home);
authrouter.get("/register", authController.registerGet);
authrouter.get("/login", authController.loginGet);
authrouter.get("/logout", authController.logout);
authrouter.get("/dashboard", authMiddleware.isAuthenticated, dashboardController.dashboardGet);
authrouter.get("/become-member", authMiddleware.isAuthenticated, memberController.becomeMemberGet);
authrouter.get("/new-message",authMiddleware.isAuthenticated, memberMiddleware.isMember, dashboardController.NewMessageGet);
authrouter.get("/admin", authMiddleware.isAuthenticated, adminMiddleware.isAdmin, adminController.adminDashboardGet);
authrouter.post("/become-member", authMiddleware.isAuthenticated, memberController.becomeMemberPost);
authrouter.post("/new-message", authMiddleware.isAuthenticated, memberMiddleware.isMember, dashboardController.newMessagePost);


authrouter.post(
    "/admin/delete/:id",
    authMiddleware.isAuthenticated,
    adminMiddleware.isAdmin,
    adminController.deleteMessagePost
);

authrouter.post("/login", (req, res, next) => {

    passport.authenticate("local", (err, user, info) => {

        if (err) {
            return next(err);
        }

        if (!user) {
            return res.render("login", {
                error: info.message
            });
        }

        req.logIn(user, (err) => {

            if (err) {
                return next(err);
            }

            if (user.es_admin) {
                return res.redirect("/admin");
            }

            return res.redirect("/dashboard");

        });

    })(req, res, next);

});

authrouter.post(

    "/register",

    validationController.validateRegister,

    validationController.checkValidation,

    authController.registerPost

);





module.exports = authrouter;