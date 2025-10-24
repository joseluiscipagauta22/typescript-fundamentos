/* 
  ¿Qué es POO?
  La Programación Orientada a Objetos (POO) es una abstracción del mundo real llevada a los sistemas.
  Es decir, tomamos cosas que existen en la vida real —como personas, autos, animales o productos— 
  y las representamos en el código usando clases y objetos.

  conceptos:
  1. Encapsulación → proteger los datos.
  2. Abstracción → mostrar solo lo necesario.
  3. Herencia → reutilizar código.
  4. Polimorfismo → permitir que un mismo método se comporte diferente según el objeto.
*/

/* 
  ¿Ques una Clase?
  Una clase en TypeScript es una estructura que define cómo deben ser los objetos, 
  especificando sus atributos (propiedades), sus comportamientos (métodos) y, opcionalmente, 
  su constructor (para inicializar valores).
*/


/* 
  ¿Que es un objeto?
  Un objeto es una instancia (un ejemplar) que se crea a partir de una clase.
*/

/* 
  ¿Que es una interface?
  Es como un contrato que dice qué propiedades y métodos debe tener una clase u objeto,
  pero no contiene lógica (no tiene código dentro)
*/

interface IPersona {
  nombre: string;
  edad: number;
  profesion: string;
  ejerce: boolean;
  saludar(): void;
}

// estructura basica 
class Persona implements IPersona {
  // Propiedades (atributos)
  nombre: string;
  edad: number;
  profesion: string;
  ejerce: boolean;

  // Constructor (se ejecuta al crear el objeto)
  constructor(nombre: string, edad: number, profesion: string, ejerce: boolean) {
    this.nombre = nombre;
    this.edad = edad;
    this.profesion = profesion;
    this.ejerce = ejerce;
  }

  // Método (acción o comportamiento)
  saludar(): void {
    console.log(`Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años. y soy ${this.profesion}`);
  }
}

// Crear un objeto de la clase Persona
const persona1 = new Persona("José", 25, 'desarrollador', true);
console.log(persona1);
persona1.saludar();


