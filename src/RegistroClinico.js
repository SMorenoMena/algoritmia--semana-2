const ListaEnlazada = require("./ListasEnlazada");

class RegistroClinico{
    constructor(){
        this.historiales = new Map();

    }

    registrarAtencion(mascota, atencion){
        if(!this.historiales.has(mascota)){
            const historial = new ListaEnlazada()
            this.historiales.set(mascota,historial)
        }

        const historial = this.historiales.get(mascota);   
        historial.agregarAlFinal(atencion);
    }
    
    
    

}

module.exports = RegistroClinico;
