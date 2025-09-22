let listaNome = [];
function adicionarAmigo(){
    listaNome.push(document.getElementById('amigo').value);
    document.getElementById('amigo').value = ' ';
    document.getElementById('listaAmigos').innerHTML += `<li>${listaNome[listaNome.length-1]}</li>`;
}

function sortearAmigo(){
    indiceElementoSorteado = Math.floor(Math.random() * listaNome.length);
    console.log(listaNome[indiceElementoSorteado]);
    document.getElementById('resultado').innerHTML = listaNome[indiceElementoSorteado];
}