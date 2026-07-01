export class Persona {
    
    nombre: string = "";
    apellido: string = "";
    edad: number = 0;
    estado: boolean = true;
}

export class Persona1 {
    
    nombre: string;
    apellido: string;
    edad: number;
    estado: boolean;

    constructor(
        nombre: string,
        apellido: string,
        edad: number,
        estado: boolean
    ) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.edad = edad;
        this.estado = estado;
    }
}