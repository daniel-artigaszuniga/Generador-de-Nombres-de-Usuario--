// solicitamos al usuario su nombre al usuario
let nombre = prompt("Ingrese su nombre:"); 

// Solicitar nombre y apellido al usuario
let apellido = prompt("Ingrese su apellido:");


// Primera letra del nombre en minúsculas
let inicialNombre = nombre.charAt(0).toLowerCase();

// Primeras tres letras del apellido en minúsculas
let primerasLetrasApellido = apellido.slice(0, 3).toLowerCase();

// Generar un número aleatorio de dos dígitos // Número entre 10 y 99
let numeroAleatorio = Math.floor(Math.random() * 90) + 10;  
// Concatenar para formar el nombre de usuario
let nombreUsuario = inicialNombre + primerasLetrasApellido + numeroAleatorio;

// Mostrar el nombre de usuario generado en la consola
console.log(`Tu nuevo nombre de usuario es: ${nombreUsuario}`);


