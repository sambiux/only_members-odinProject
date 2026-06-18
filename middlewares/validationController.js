const { body, validationResult } = require("express-validator");

const validateRegister = [

    body("firstName")
        .trim()
        .notEmpty()
        .withMessage("El nombre es obligatorio")
        .isLength({min:2})
        .withMessage("Debe tener mínimo 2 caracteres")
        .escape(),

    body("lastName")
        .trim()
        .notEmpty()
        .withMessage("El apellido es obligatorio")
        .escape(),

    body("email")
        .trim()
        .isEmail()
        .withMessage("Correo inválido")
        .normalizeEmail(),

    body("password")
        .isLength({min:8})
        .withMessage("La contraseña debe tener mínimo 8 caracteres"),

    body("confirmPassword")
        .custom((value,{req})=>{
            if(value !== req.body.password){
                throw new Error("Las contraseñas no coinciden");
            }

            return true;
        })

];

function checkValidation(req,res,next){

    const errors = validationResult(req);

    if(!errors.isEmpty()){

        return res.status(400).json(errors.array());

    }

    next();

}

module.exports = {

validateRegister,

checkValidation

}