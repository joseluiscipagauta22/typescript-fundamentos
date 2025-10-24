/* 
  1. Función con tipos en los parámetros
  Puedes indicar qué tipo de dato debe recibir cada parámetro. 
*/
const nombreFuncion = (parametros: string) => {
    console.log(parametros);
};
nombreFuncion('parametros');

/* 
  2. Función con tipo de retorno
  También puedes indicar qué tipo de valor devuelve la función usando : tipo después de los paréntesis. 
*/
const sumarDosNumeros = (a: number, b: number): number => {
  return a + b;
};
console.log(sumarDosNumeros(5, 3));

// También puedes hacerlo en una sola línea (sin return ni llaves):
const sumarTresNum = (a: number, b: number, c: number): number => a + b + c;
console.log(sumarTresNum(1,2,3));

/* 
  3. Función que no devuelve nada → void
  Si la función solo ejecuta código pero no devuelve nada, se usa el tipo void. 
*/
const mostrarSaludo = (nombre: string): void => {
  console.log(`Hola, ${nombre}!`);
};
mostrarSaludo("José");