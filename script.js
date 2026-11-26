// Endereço da API Python (Flask)
const API_URL = "http://localhost:5000/itens";

// Ao Carregar a página, busca os itens e configura o formulário
document.addEventListener("DOMContentLoaded", () => {
    carregarItens();
    document.getElementById("form-cadastro").addEventListener("submit", cadastrarItem); });

//=================================================================
// [R] RAD - Requisições GET para listar todos os itens
//=================================================================
async function carregarItens() {
    try {
        const response = await fetch(API_URL); //  GET é o método padrão do fetch
        const itens = await response.json();

        const tabela = document.getElementById("tabela-itens");
        tabela.innerHTML = ""; // Limpa a tabela antes de redesenhar

        itens.forEach(item => {
            const tr = document.createElement("tr");

            const botaoAcao = item.status === "Disponivel" ? "Remover" 
               ? `<button onclick=" devolveritem(${item.id})">Devolver</button>`
               : `<span>Retirado por: <b>${item.pessoa_retirada}</b></span>`;
               
            tr.innerHTML = `
                <td>${item.id}</td>
                <td>${item.titulo}</td>
                <td>${item.descricao}</td>
                <td>${item.local_encontrado}</td>
                <td>${item.data_encontrado}</td>
                <td>${item.status}</td>
                <td>${botaoAcao}</td>
            `;
            tabela.appendChild(tr);
        });
    } catch (error) {
        console.error("Erro ao carregar itens:", error);
    }
}