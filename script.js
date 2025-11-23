let cardContainer = document.querySelector(".card-container");
let dados = [];

async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();

    let termo = document.querySelector("input").value.trim().toLowerCase();

    // Se não tiver nada digitado → mostra tudo
    if (termo === "") {
        renderizarCards(dados);
        return;
    }

    // Filtra por nome OU descrição
    let filtrados = dados.filter(item =>
        item.nome.toLowerCase().includes(termo) ||
        item.descricao.toLowerCase().includes(termo)
    );

    // Renderiza só os resultados filtrados
    renderizarCards(filtrados);
}

function renderizarCards(lista) {
    cardContainer.innerHTML = "";

    if (lista.length === 0) {
        cardContainer.innerHTML = `
            <p style="color: #666; font-size: 1.2rem; text-align: center;">
                Nenhum resultado encontrado...
            </p>
        `;
        return;
    }

    for (let item of lista) {
        let article = document.createElement("article");
        article.classList.add("card");

        article.innerHTML = `
            <h2>${item.nome.toUpperCase()}</h2>

            <p><strong>${item.descricao}</strong></p>

            <a href="${item.link}" target="_blank">Ver mais informações</a>
        `;

        cardContainer.appendChild(article);
    }
}


