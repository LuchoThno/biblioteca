const axios = require('axios');
const readline = require('readline');

// API pública Gutendex
const BASE_URL = 'https://gutendex.com';

// ----------------------------------------
// Usuarios en general (simulados)
// ----------------------------------------

// Tarea 1: Obtener la lista de libros disponibles
async function obtenerLibros() {
    try {
        const response = await axios.get(`${BASE_URL}/books`);
        console.log("Tarea 1 - Lista de libros:", response.data.results.slice(0, 5));
    } catch (error) {
        console.error("Error al obtener libros:", error.message);
    }
}

// Tarea 2: Obtener libro por ID (simula ISBN)
async function obtenerLibroPorID(id) {
    try {
        const response = await axios.get(`${BASE_URL}/books/${id}`);
        console.log("Tarea 2 - Libro por ID:", response.data);
    } catch (error) {
        console.error("Error al buscar libro por ID:", error.message);
    }
}

// Tarea 3: Obtener libros por autor
async function obtenerLibrosPorAutor(autor) {
    try {
        const response = await axios.get(`${BASE_URL}/books?search=${autor}`);
        console.log(`Tarea 3 - Libros del autor "${autor}":`, response.data.results.slice(0, 5));
    } catch (error) {
        console.error("Error al buscar libros por autor:", error.message);
    }
}

// Tarea 4: Obtener libros por título
async function obtenerLibrosPorTitulo(titulo) {
    try {
        const response = await axios.get(`${BASE_URL}/books?search=${titulo}`);
        console.log(`Tarea 4 - Libros con título "${titulo}":`, response.data.results.slice(0, 5));
    } catch (error) {
        console.error("Error al buscar libros por título:", error.message);
    }
}

// Tarea 5: Obtener reseñas de libro (simuladas)
async function obtenerResena(id) {
    console.log(`Tarea 5 - Reseñas del libro ${id}:`);
    console.log([
        { user: "Ana", review: "Me encantó este libro" },
        { user: "Luis", review: "Muy recomendable" }
    ]);
}

// ----------------------------------------
// Usuarios registrados (simulados)
// ----------------------------------------
async function registrarUsuario(usuario) {
    console.log("Tarea 6 - Usuario registrado:", usuario);
}

async function loginUsuario(credentials) {
    console.log("Tarea 7 - Inicio de sesión simulado para:", credentials.email);
    return "TOKEN_DE_PRUEBA";
}

async function agregarResena(id, resena, token) {
    console.log(`Tarea 8 - Reseña agregada al libro ${id}:`, resena);
}

async function eliminarResena(id, token) {
    console.log(`Tarea 9 - Reseña eliminada del libro ${id}`);
}

// ----------------------------------------
// Node.js métodos Async/Await y Promises
// ----------------------------------------

// Tarea 10: Callback
function obtenerTodosLibrosCallback(callback) {
    axios.get(`${BASE_URL}/books`)
        .then(response => callback(null, response.data.results.slice(0,5)))
        .catch(error => callback(error));
}

// Tarea 11: Promises por ID
function buscarPorID(id) {
    return axios.get(`${BASE_URL}/books/${id}`);
}

// Tarea 12: Promises por autor
function buscarPorAutor(autor) {
    return axios.get(`${BASE_URL}/books?search=${autor}`);
}

// Tarea 13: Promises por título
function buscarPorTitulo(titulo) {
    return axios.get(`${BASE_URL}/books?search=${titulo}`);
}

// ----------------------------------------
// Menú interactivo
// ----------------------------------------
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function mostrarMenu() {
    console.log("\n===== MENÚ DE TAREAS =====");
    console.log("5. Obtener la Reseña del libro");
    console.log("6. Registrar nuevo usuario");
    console.log("7. Iniciar sesión como usuario registrado");
    console.log("8. Añadir/Modificar una reseña de libro");
    console.log("9. Eliminar la reseña de un libro");
    console.log("10. Obtener todos los libros (callback)");
    console.log("11. Buscar por ID (Promise)");
    console.log("12. Búsqueda por autor (Promise)");
    console.log("13. Búsqueda por título (Promise)");
    console.log("14. Enviar enlace GitHub del proyecto");
    console.log("0. Salir");

    rl.question("Seleccione una opción: ", async (opcion) => {
        switch(opcion) {
            case '5':
                rl.question("Ingrese ID del libro: ", async (id) => {
                    await obtenerResena(id);
                    mostrarMenu();
                });
                break;

            case '6':
                rl.question("Ingrese nombre: ", (name) => {
                    rl.question("Ingrese email: ", (email) => {
                        rl.question("Ingrese password: ", async (password) => {
                            await registrarUsuario({ name, email, password });
                            mostrarMenu();
                        });
                    });
                });
                break;

            case '7':
                rl.question("Ingrese email: ", (email) => {
                    rl.question("Ingrese password: ", async (password) => {
                        await loginUsuario({ email, password });
                        mostrarMenu();
                    });
                });
                break;

            case '8':
                rl.question("Ingrese ID del libro: ", (id) => {
                    rl.question("Ingrese reseña: ", async (review) => {
                        const token = "TOKEN_DE_PRUEBA"; // simulado
                        await agregarResena(id, { review }, token);
                        mostrarMenu();
                    });
                });
                break;

            case '9':
                rl.question("Ingrese ID del libro: ", async (id) => {
                    const token = "TOKEN_DE_PRUEBA"; // simulado
                    await eliminarResena(id, token);
                    mostrarMenu();
                });
                break;

            case '10':
                obtenerTodosLibrosCallback((err, data) => {
                    if(err) console.error(err);
                    else console.log("Tarea 10 - Libros con callback:", data);
                    mostrarMenu();
                });
                break;

            case '11':
                rl.question("Ingrese ID del libro: ", async (id) => {
                    buscarPorID(id)
                        .then(res => console.log("Tarea 11 - Libro por ID (Promise):", res.data))
                        .catch(err => console.error(err))
                        .finally(() => mostrarMenu());
                });
                break;

            case '12':
                rl.question("Ingrese autor: ", async (autor) => {
                    buscarPorAutor(autor)
                        .then(res => console.log("Tarea 12 - Libros por autor (Promise):", res.data.results.slice(0,5)))
                        .catch(err => console.error(err))
                        .finally(() => mostrarMenu());
                });
                break;

            case '13':
                rl.question("Ingrese título: ", async (titulo) => {
                    buscarPorTitulo(titulo)
                        .then(res => console.log("Tarea 13 - Libros por título (Promise):", res.data.results.slice(0,5)))
                        .catch(err => console.error(err))
                        .finally(() => mostrarMenu());
                });
                break;

            case '14':
                console.log("Proyecto disponible en GitHub: https://github.com/tu-usuario/tu-repo");
                mostrarMenu();
                break;

            case '0':
                console.log("Saliendo...");
                rl.close();
                break;

            default:
                console.log("Opción no válida");
                mostrarMenu();
                break;
        }
    });
}

// ----------------------------------------
// Ejecutar menú
// ----------------------------------------
mostrarMenu();

