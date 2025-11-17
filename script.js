let total = 0;
let contador = 0;

function addCarrinho(nome, preco) {
    total += preco;
    contador++;

    document.getElementById("cartCount").innerText = contador;

    let lista = document.getElementById("listaCarrinho");
    let linha = `<tr><td>${nome}</td><td>R$ ${preco}</td></tr>`;
    lista.innerHTML += linha;

    document.getElementById("totalValor").innerText = total;
}

document.getElementById("btnCarrinho").onclick = () => {
    document.getElementById("popupCarrinho").style.display = "flex";
}

document.getElementById("fecharPopup").onclick = () => {
    document.getElementById("popupCarrinho").style.display = "none";
}

document.getElementById("limparCarrinho").onclick = () => {
    total = 0;
    contador = 0;
    document.getElementById("listaCarrinho").innerHTML = "";
    document.getElementById("totalValor").innerText = "0";
    document.getElementById("cartCount").innerText = "0";
}

function animarBotao(botao) {
    botao.classList.add("animate");
    setTimeout(() => botao.classList.remove("animate"), 500);
}

function mostrarAviso() {
    let aviso = document.createElement("div");
    aviso.className = "popupAdd";
    aviso.innerText = "✓ Adicionado ao carrinho!";
    document.body.appendChild(aviso);

    setTimeout(() => aviso.remove(), 1000);
}

// Modifique a função addCarrinho assim:
function addCarrinho(id) {
    let cart = getCarrinho();
    cart[id] = (cart[id] || 0) + 1;
    salvarCarrinho(cart);
    abrirPopup();
    renderCarrinho();

    // Ativa animações
    let botao = event.target;
    animarBotao(botao);
    mostrarAviso();
}

