// Ejercicio 2: Simula obtener un perfil de usuario con async/await

function getUserProfile() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ id: 1, name: "Juan Manuel", role: "Estudiante" });
        }, 1000);
    });
}

async function runExercise2() {
    try {
        let user = await getUserProfile();
        console.log("Ejercicio 2: Perfil de usuario:", user);
    } catch (error) {
        console.log(error);
    }
}

runExercise2();
