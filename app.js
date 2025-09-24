let amigos = [];
function agregarAmigo() {
    const nombreInput = document.getElementById('amigo');
    const lista = document.getElementById('listaAmigos');
    const nombreAmigo = nombreInput.value.trim();

    if (nombreAmigo === '') {
        alert('Por favor, escribe un nombre válido.');
        return; 
    }
    amigos.push(nombreAmigo);

    const nuevoAmigoElemento = document.createElement('li');
    nuevoAmigoElemento.textContent = nombreAmigo;
    lista.appendChild(nuevoAmigoElemento); 
    nombreInput.value = '';
    nombreInput.focus();
}

function sortearAmigo() {
    if (amigos.length < 2) {
        alert('Debes agregar al menos dos amigos para poder sortear.');
        return; 
    }
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoGanador = amigos[indiceAleatorio];
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `¡El amigo secreto es: <strong>${amigoGanador}</strong>!`;
    amigos = [];
    document.getElementById('listaAmigos').innerHTML = '';  
}
