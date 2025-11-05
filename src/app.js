import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
  console.log("Hello Rigo from the console!");
};


//ternarias!!!
let age = 2
if (age > 70) console.log('pepe estas viejo')

if (age > 70){ 
  console.log('pepe estas viejo')
} else {
  console.log('pepe estas en talla')
}


// syntax

// condicion ? true : false 

age > 70 ? console.log('pepe tienes mas de 70') : console.log('pepe tienes menos de 70')

console.log(`
  ${age > 70 ? 'pepe tienes mas de 70' : 'pepe tienes menos de 70'}
`)


// const isOlderThan18 = (age) =>{
//   return age>=18 ? 'pepe tienes mas de 18' : 'pepe tienes menos de 18'
// }


const isOlderThan18 = (age) =>{
  if (age>=18) {
    return 'pepe tienes mas de 18'
  }
  return  'pepe tienes menos de 18'
}

let pepe = ''
if (age) console.log('tenemos edad') // age tiene valor, esta definido, se muestra tenemos edad
if (pepe) console.log('tenemos pepe') // pepe tiene como valor un string vacio (''), por eso no se muestra tenemos pepe 
// ejemplo ternaria solo con if
age && console.log('tenemos edad ternaria')// age tiene valor, esta definido, se muestra tenemos edad
pepe && console.log('tenemos edad pepe')// pepe tiene como valor un string vacio (''), por eso no se muestra tenemos pepe 

age>10 && console.log('es mayor de 10')// condicion de age superior a 10



//ejemplo para que devuelva entre dos variables en dependencia del orden que se establezca
console.log(age || 'no tenemos edad') // devuelve 2, el valor de age

console.log(pepe || 'no tenemos pepe')// devuelve 'no tenemos pepe' porque pepe no tiene valor

console.log(isOlderThan18(age))

// si pepe no tiene informacion, asigna el valor de age

const result = pepe || 'valor por defecto'

console.log('result --> ',result)
console.log( pepe || age)