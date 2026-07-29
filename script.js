let temperatura;

while (true) {
    temperatura =prompt("Ingrese la temperatura");
    temperatura = Number(temperatura);
    
    if(!isNaN(temperatura)){
        break;
    }
    alert("Digite un numero valido:");
}

let tem_kelvin = temperatura + 273.15;
let tem_fahrenheit = (temperatura * 9 / 5) + 32;

console.log(`Grados Celcius: ${temperatura}`);
console.log(`Grados Kelvin: ${tem_kelvin}`);
console.log(`Grados Fahrenheit: ${tem_fahrenheit}`);

const sectionConvertidor = document.getElementById("Convertidor")

sectionConvertidor.innerHTML += `
    <h3>Resultados: </h3>    
    <p><strong>Grados Celcius <strong>${temperatura}</p>    
    <p><strong>Grados Kelvin: <strong>${tem_kelvin}</p>    
    <p><strong>Grados Fahrenheit: <strong>${tem_fahrenheit}</p>    
`;
