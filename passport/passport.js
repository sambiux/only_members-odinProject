const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcryptjs");

const pool = require("../db/pool");

passport.use(
  new LocalStrategy({
      usernameField: "email",
      passwordField: "password"
    },async (username, password, done) => {

    console.log("Username recibido:", username);
    console.log("Password recibida:", password);

    try {

      const { rows } = await pool.query(
        "SELECT * FROM usuarios WHERE correo_electronico = $1",
        [username]
      );

      console.log(rows);

      const user = rows[0];

      if (!user) {
        console.log("Usuario no encontrado");
        return done(null, false, { message: "Usuario no existe" });
      }

      const match = await bcrypt.compare(password, user.contrasena_hash);

      console.log("Coinciden?", match);

      if (!match) {
        console.log("Contraseña incorrecta");
        return done(null, false, { message: "Contraseña incorrecta" });
      }

      console.log("Login correcto");

      return done(null, user);

    } catch(err){
      console.log(err);
      return done(err);
    }

  })
);


passport.serializeUser((user,done)=>{

    done(null,user.id);

});

passport.deserializeUser(async(id,done)=>{

    try{

        const {rows} = await pool.query(

            `
            SELECT *
            FROM usuarios
            WHERE id = $1
            `,
            [id]

        );

        done(null,rows[0]);

    }

    catch(err){

        done(err);

    }

});

module.exports = passport;