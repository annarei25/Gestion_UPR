const readline = require('readline-sync');
const fs = require('fs');

let trabajadores= [];

// objeto trabajador
class Trabajador {
    constructor(ci, nom, edad, salario, docencia, grado, area) {
        this.ci = ci;
        this.nom = nom;
        this.edad = edad;
        this.salario = salario;
        this.docencia = docencia;
        this.grado = grado;
        this.area = area;
    }
}

function mostrarMenu(){
    console.log('Menu de sistema de gestion. Seleccione una opcion');
    console.log("1-Insertar trabajador \n 2-Modificar trabajador \n 3- Eliminar trabajador \n 4-Cantidad de trabajadores por salario \n5-Verificar docencia \n6-Contar Dr. \n7-Calcular promedio de edad \n8-Mostrar trabajadores por area dada \n9-Salir");
}

//1 opcion
function insertarTrab(){
    const ci= readline.question('Inserte ci: ')
    const nom= readline.question('Inserte nombre: ')
    const edad= parseInt(readline.question('Inserte edad: '))
    const salario= parseFloat(readline.question('Inserte salario: '))
    const docencia = readline.question('Es docente? Responda si o no: ').toLowerCase() === 'si';
    let grado = '';
    if (docencia) {
    grado = escogerGrado();
    }
    let area = readline.question("Ingrese el área de trabajo: ");
    let nuevoTrab = new Trabajador(ci, nom, edad, salario, docencia, grado, area);
    trabajadores.push(nuevoTrab);
        console.log("Se ha agregado el trabajador." + nom);
}

function escogerGrado() {
    console.log("Escoja el grado cientifico: ");
        console.log("1. Msc");
        console.log("2. Dr");

        let opcion = readline.question("Seleccione una de las opciones: ");

        switch(opcion){
            case '1': return "Msc";
            case '2': return "Dr";
            default:
            console.log("Opción no válida. Intente nuevamente.");
            return escogerGrado();
        }
    }

function mostrarTrabajadores() {
    console.log("--------------------------------");
    
    if(trabajadores.length===0) console.log("No hay trabajadores registrados.");

    trabajadores.forEach((t, i) => {
        console.log(`${i+1}. CI: ${t.ci}, Nombre: ${t.nom}, Edad: ${t.edad}, Salario: ${t.salario}, Es Docente: ${t.docencia}, Grado: ${t.grado}, Área: ${t.area}`);
    });
}    

//2 opcion
function modificarTrab(){
    if(trabajadores.length===0) console.log("Lista vacia.");

    mostrarTrabajadores();
    let i = parseInt(readline.question("Inserte el trabajador a modificar (en numero): ")) - 1;
    
    if (i < 0 || i >= trabajadores.length) {
        console.log("Índice inválido.");
        return;
    }

    let ci = readline.question("Ingrese el CI nuevo: ");
    let nom = readline.question("Ingrese el nombre: ");
    let edad = parseInt(readline.question("Ingrese la edad: "));
    let salario = parseFloat(readline.question("Ingrese el salario: "));
    let docencia = readline.question("Es docente? Responda si o no: ").toLowerCase() === 'si';
    let grado = "";

    if(docencia) {
    grado = escogerGradoDocente();
    }

    let area = readline.question("Ingrese el área de trabajo: ");
    let trabajadorModificado = new Trabajador(ci, nom, edad, salario, docencia, grado, area);

    trabajadores[i] = trabajadorModificado;
        console.log("Trabajador modificado exitosamente.");
}

//3 opcion
function eliminarTrab(){
    if(trabajadores.length===0) console.log("Lista vacia.");

    mostrarTrabajadores();
    let i = parseInt(readline.question("Inserte el trabajador a eliminar (en numero): ")) - 1;
    if (i < 0 || i >= trabajadores.length) {
        console.log("Índice inválido.");
        return;
    }

    let eliminado = trabajadores.splice(i, 1);
    console.log(`Trabajador ${eliminado[0].nom} eliminado exitosamente.`);
    console.log("Trabajadores restantes:");
    mostrarTrabajadores();
}

//4 opcion
function contarPorSalario(){
    if(trabajadores.length===0) console.log("Lista vacia.");

    let salarioMax = parseFloat(readline.question("Ingrese el salario a buscar: "));
    let count = trabajadores.filter(t => t.salario > salarioMax).length;
    console.log(`Cantidad de trabajadores con salario mayor a ${salarioMax}: ${count}`);

    if(count === 0) console.log("No hay trabajadores con salario mayor al dado.");

}

//5 opcion
function verificarDocencia(){
    if(trabajadores.length===0) console.log("Lista vacia.");
    let ci = readline.question("Ingrese el CI del trabajador a verificar: ");
    let trabajador = trabajadores.find(t => t.ci === ci);   
    if(trabajador) {
        if(trabajador.docencia) {
            console.log(`El trabajador ${trabajador.nom} es docente con grado ${trabajador.grado}.`);
        } else {
            console.log(`El trabajador ${trabajador.nom} no es docente.`);
        }
    }
}

//6 opcion
function contarDr(){
    if(trabajadores.length===0) console.log("Lista vacia.");    

    let count = trabajadores.filter(t => t.grado === 'Dr').length;
    console.log(`Cantidad de doctores: ${count}`);
    if(count === 0) console.log("No hay doctores en la lista.");
}

//7 opcion
function promedioEdad(){
    if(trabajadores.length===0) console.log("Lista vacia.");   
    let totalEdad = trabajadores.reduce((sum, t) => sum + t.edad, 0);
    let promedio = totalEdad / trabajadores.length;
    console.log(`El promedio de edad de los trabajadores es: ${promedio.toFixed(2)}`);
}

//8 opcion
function mostrarPorArea(){
    if(trabajadores.length===0) console.log("Lista vacia.");
    let area = readline.question("Ingrese el área a buscar: ");
    let filtrados = trabajadores.filter(t => t.area.toLowerCase() === area.toLowerCase());  
    if(filtrados.length > 0) {
        console.log(`Trabajadores en el área ${area}:`);
        filtrados.forEach(t => {
            console.log(`CI: ${t.ci}, Nombre: ${t.nom}, Edad: ${t.edad}, Salario: ${t.salario}, Es Docente: ${t.docencia}, Grado: ${t.grado}, Área: ${t.area}`);
        });
    } else {
        console.log(`No hay trabajadores en el área ${area}.`);
    }
}



function main(){

    let opcion = '';
    while(opcion !== '9'){
        mostrarMenu();
        opcion = readline.question("Seleccione una de las opciones: ");
        switch(opcion){
            case '1': insertarTrab(); break;
            case '2': modificarTrab(); break;
            case '3': eliminarTrab(); break;
            case '4': contarPorSalario(); break;
            case '5': verificarDocencia(); break;
            case '6': contarDr(); break;
            case '7': promedioEdad(); break;
            case '8': mostrarPorArea(); break;
            case '9': console.log("Saliendo del sistema..."); break;
            default: console.log("Opción no válida. Intente nuevamente.");
        }
    }
}

//crear fichero con info
try {
    const data = fs.readFileSync("trabajadores.json", "utf8");
    trabajadores = JSON.parse(data);
} catch (err) {
    trabajadores = [];
}

function guardarTrabajadores() {
    fs.writeFileSync("trabajadores.json", JSON.stringify(trabajadores, null, 2));
}

process.on('exit', guardarTrabajadores);
process.on('SIGINT', () => { guardarTrabajadores(); process.exit(); });

main();
