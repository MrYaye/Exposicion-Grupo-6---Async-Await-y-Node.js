// Ejercicio 1: Espera una promesa con async/await

function waitTwoSeconds() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Finished after 2 seconds");
        }, 2000);
    });
}

async function runExercise1() {
    try {
        let result = await waitTwoSeconds();
        console.log("Ejercicio 1:", result);
    } catch (error) {
        console.log(error);
    }
}

runExercise1();
