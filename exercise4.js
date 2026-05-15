// Ejercicio 4: Procesar múltiples tareas asíncronas en secuencia

function getUserProfile(id) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ id, name: `Usuario ${id}`, role: "Estudiante" });
        }, 1000);
    });
}

async function runExercise4() {
    try {
        let userIds = [1, 2, 3];
        for (let id of userIds) {
            let user = await getUserProfile(id);
            console.log("Ejercicio 4: Perfil de usuario:", user);
        }
    } catch (error) {
        console.log(error);
    }
}

runExercise4();