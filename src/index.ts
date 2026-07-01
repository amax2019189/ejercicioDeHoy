import { Persona, Persona1 } from "./Persona";

const persona1 = new Persona();

persona1.nombre = "Antonio";
persona1.apellido = "Gonzalez";
persona1.edad = 20;
persona1.estado = true;

console.log(persona1);

const persona2 = new Persona1("Alejandro", "Max", 20, false);

console.log(persona2);