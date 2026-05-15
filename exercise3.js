// Ejercicio 3: Manejo de errores con async/await

function delayedError() {
    return new Promise((_, reject) => {
        setTimeout(() => {
            reject(new Error("Algo falló en la operación"));
        }, 1500);
    });
}

async function runExercise3() {
    try {
        let result = await delayedError();
        console.log(result);
    } catch (error) {
        console.log("Ejercicio 3: Error capturado:", error.message);
    }
}

runExercise3();
