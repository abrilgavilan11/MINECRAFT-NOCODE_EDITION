const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 

const validateRegister = (body) => {
    const errors = []; 

    if (!body || Object.keys(body).length === 0) {
        errors.push({field: "body", message: "El cuerpo de la solicitud no puede estar vacio."}); 
        return errors
    }; 

    if((!body.name || typeof body.name !== "string" || body.name.trim() === "")){
        errors.push({field: "name", message: "El nombre es obligatorio"});
    }

    if(!body.email || typeof body.email !== "string" || body.email.trim() === ""){ 
        errors.push({field: "email", message: "El email es obligatorio."});
    }else if(!emailRegex.test(body.email)){
        errors.push({field: "emial", message: "El formato del email no es válido."});
    }

    if(!body.password || typeof body.password !== "string"){ 
        errors.push({field: "password", message: "La contraseña es obligatoria."});
    }else if(body.password.length < 6){ 
        errors.push({field: "password", message: "La constraseña debe tener al menos 6 caracteres."});
    }

    return errors;
}

const validateLogin = (body) => {
    const errors = []; 

    if(!body || Object.keys(body).length === 0) {
        errors.push({field: "body", message: "El cuerpo de la solicitud no puede estar vacio."});
        return errors;
    }

    if(!body.email || typeof body.email !== "string" || body.email.trim() === ""){
        errors.push({field: "email", message: "El email es obligatorio"}); 
    }

    if(!body.password || typeof body.password !== "string"){
        errors.push({field: "password", message: "La contraseña es obligatoria."})
    }

    return errors;
}

const validateTokenBody = (body) => {
    const errors = []; 

    if(!body || !body.refreshToken || typeof body.refreshToken !== "string" || body.refreshToken.trim === ""){
        errors.push({field: "refreshToken", message: "El refreshToken es obligatorio en el cuerpo de la solicitud."})
    }

    return errors;
}

module.exports = {
    validateRegister,
    validateLogin,
    validateTokenBody
}