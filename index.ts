///////////////////////////////////////// INTRODUCCION //////////////////////////////////////////////////////////////
/* 
    TypeScript es super set de javascript creado por Microsoft que amplía a JavaScript agregándole tipos estáticos,
    lo que permite detectar errores antes de ejecutar el código y facilita el desarrollo de aplicaciones grandes y seguras.
    En resumen: TypeScript = JavaScript + Tipos + Detección de errores en tiempo de desarrollo.

    tipos estáticos significa que el tipo de cada variable se conoce y se verifica antes de ejecutar el programa, es decir, 
    en tiempo de compilación.

    y gracias a estos tipos estaticos es posible la detección temprana de errores, 
    es decir, mientras lo estás escribiendo o compilando.
*/

////////////////////////////////////////////////TIPOS DE DATOS BASICOS//////////////////////////////////////
/* 
    1. string – Cadenas de texto
    Representan texto entre comillas simples, dobles o backticks (template strings).
*/
let nombre: string = "José";
let saludo: string = `Hola, ${nombre}`;
console.log(saludo);

/* 
    2. number – Números
    Incluye enteros, decimales, negativos, hexadecimales, binarios y octales.
*/
let edad: number = 25;
let precio: number = 99.99;
let binario: number = 0b1010; // 10 en binario
console.log(edad, precio, binario);

/* 
    3. boolean – Verdadero o falso
    Solo puede tener dos valores: true o false.
*/
let activo: boolean = true;
let esMayor: boolean = edad > 18;
console.log(activo, esMayor);

/* 
    4. null y undefined
    undefined: una variable declarada pero sin valor.
    null: una variable intencionalmente vacía.
*/
let sinValor: undefined = undefined;
let vacio: null = null;
console.log(sinValor);
console.log(vacio);

/* 
    5. any – Cualquier tipo
    Permite almacenar cualquier valor, desactivando las comprobaciones de tipo.
    Útil para datos dinámicos, pero se recomienda evitarlo.
*/
let variable: any = "texto";
variable = 10;
variable = true;
console.log(typeof variable);

/* 
    6. array – Arreglos
    Colecciones de valores del mismo tipo.
*/
let numeros: number[] = [1, 2, 3, 4];
let frutas: Array<string> = ["manzana", "pera"];
console.log(numeros);
console.log(frutas);

/* 
    7. tuple (tupla) – Arreglos con tipos fijos y ordenados
    Cada posición tiene un tipo específico.
*/
let persona: [string, number] = ["José", 25];
console.log(persona);



