// 1. Función con tipos en los parámetros
// Puedes indicar qué tipo de dato debe recibir cada parámetro.
function saludar(nombre: string) {
  console.log(`Hola, ${nombre}`);
}
saludar('Jose');
// saludar(123);


// 2. Función con tipo de retorno
// También puedes indicar qué tipo de valor devuelve la función usando : tipo después de los paréntesis.
function sumar(a: number, b: number): number {
  return a + b;
}
let resultado = sumar(5, 10); // Devuelve un number
console.log(resultado);


// 3. Función que no devuelve nada → void
// Si la función solo ejecuta código pero no devuelve nada, se usa el tipo void.
function mostrarMensaje(): void {
  console.log("Bienvenido a TypeScript!");
}
mostrarMensaje();

// 4. Parámetros opcionales
// Si un parámetro no siempre se usa, puedes hacerlo opcional con ?.
function mostrarDatosPersona(nombre: string, edad?: number): void {
  if (edad) {
    console.log(`Hola ${nombre}, tienes ${edad} años`);
  } else {
    console.log(`Hola ${nombre}`);
  }
}
mostrarDatosPersona("José");  
mostrarDatosPersona("Ana", 25);

