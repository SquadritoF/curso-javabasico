// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = [];
function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, escribe un nombre.");
        return;
    }
    if (amigos.includes(nombre)) {
        alert("Este nombre ya está en la lista.");
        input.value = "";
        return;
    }

    amigos.push(nombre);
    input.value = "";
    mostrarAmigos();
}

function mostrarAmigos() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = "";
    amigos.forEach((amigo, idx) => {
        const li = document.createElement('li');
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

function sortearAmigo() {
    if (amigos.length < 2) {
        alert("Agrega al menos dos amigos para sortear.");
        return;
    }

    let mezclados = [...amigos];
    for (let i = mezclados.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [mezclados[i], mezclados[j]] = [mezclados[j], mezclados[i]];
    }

    let resultado = [];
    let valido = true;
    for (let i = 0; i < amigos.length; i++) {
        if (amigos[i] === mezclados[i]) {
            valido = false;
            break;
        }
        resultado.push(`${amigos[i]} → ${mezclados[i]}`);
    }

    if (!valido) {
        sortearAmigo();
        return;
    }

    mostrarResultado(resultado);
}

function mostrarResultado(parejas) {
    const resultadoUl = document.getElementById('resultado');
    resultadoUl.innerHTML = "";
    parejas.forEach(pareja => {
        const li = document.createElement('li');
        li.textContent = pareja;
        resultadoUl.appendChild(li);
    });
}
