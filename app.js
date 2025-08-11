// Array para armazenar os nomes dos amigos
let listaDeAmigos = [];

// Função para adicionar amigo
function adicionarAmigo() {
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    // Validação: não pode ser vazio
    if (nome === "") {
        alert("Digite um nome antes de adicionar!");
        return;
    }

    // Validação: evitar nomes duplicados
    if (listaDeAmigos.includes(nome)) {
        alert("Este nome já foi adicionado!");
        return;
    }

    // Adiciona ao array
    listaDeAmigos.push(nome);

    // Atualiza lista na tela
    atualizarLista();

    // Limpa o campo
    input.value = "";
}

// Função para atualizar a lista de nomes no HTML
function atualizarLista() {
    const ul = document.getElementById("listaAmigos");
    ul.innerHTML = "";

    for (let i = 0; i < listaDeAmigos.length; i++) {
        let li = document.createElement("li");
        li.textContent = listaDeAmigos[i];
        ul.appendChild(li);
    }
}

// Função para sortear um amigo aleatoriamente
function sortearAmigo() {
    if (listaDeAmigos.length < 2) {
        alert("Adicione pelo menos 2 amigos para realizar o sorteio!");
        return;
    }

    const indiceAleatorio = Math.floor(Math.random() * listaDeAmigos.length);
    const amigoSorteado = listaDeAmigos[indiceAleatorio];

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>🎉 Seu amigo secreto é: <strong>${amigoSorteado}</strong> 🎉</li>`;
}
