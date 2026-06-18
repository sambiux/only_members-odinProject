const express = require("express");
const app = express();
const dotenv = require("dotenv").config();
const authRouter = require("./router/authRouter")
const path = require("node:path")
const session = require("express-session");
const passport = require("./passport/passport");

/*config EJS*/
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");


app.use(express.urlencoded({ extended: true }));

app.use(

    session({

        secret:process.env.SESSION_SECRET,

        resave:false,

        saveUninitialized:false

    })

);

app.use(passport.initialize());

app.use(passport.session());



app.use("/", authRouter)

const PORT = process.env.PORT || 3000;

app.listen(PORT, () =>{
    console.log(`El servidor esta corriendo en el puerto ${PORT}`);
})