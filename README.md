# Ejercicios de Node.js con Async/Await

Este repositorio contiene tres ejercicios prácticos en Node.js que demuestran el uso de promesas y async/await.

## Ejercicio 1: Espera una promesa con async/await

Este ejercicio muestra cómo usar `async/await` para esperar una promesa que se resuelve después de 2 segundos.

- **Archivo**: `exercise1.js`
- **Función principal**: `waitTwoSeconds()` crea una promesa que se resuelve con un mensaje.
- **Ejecución**: La función `runExercise1()` usa `await` para esperar la promesa y luego imprime el resultado.

Para ejecutar: `node exercise1.js`

## Ejercicio 2: Simula obtener un perfil de usuario

Este ejercicio simula la obtención de un perfil de usuario desde una fuente asíncrona, esperando 1 segundo.

- **Archivo**: `exercise2.js`
- **Función principal**: `getUserProfile()` devuelve una promesa que resuelve con un objeto de usuario.
- **Ejecución**: `runExercise2()` espera la promesa y muestra el perfil en la consola.

Para ejecutar: `node exercise2.js`

## Ejercicio 3: Manejo de errores con async/await

Este ejercicio demuestra cómo manejar errores en operaciones asíncronas usando `try/catch` con `async/await`.

- **Archivo**: `exercise3.js`
- **Función principal**: `delayedError()` crea una promesa que rechaza con un error después de 1.5 segundos.
- **Ejecución**: `runExercise3()` intenta esperar la promesa y captura el error en un bloque `catch`, imprimiendo el mensaje de error.

Para ejecutar: `node exercise3.js`

## Requisitos

- Node.js instalado en el sistema.

## Cómo ejecutar todos los ejercicios

Puedes ejecutar cada archivo individualmente con `node <nombre_del_archivo>.js`.