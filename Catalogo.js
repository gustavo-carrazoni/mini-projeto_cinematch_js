//Catalogo de Conteúdos

const catalogo = [
    {id: 0, nome: "De Volta ao Trampo", duracaoMin: 96, genero: ["AÇÃO", "AVENTURA"]},
    {id: 1, nome: "Se Tomar, Não Junta os Panos!", duracaoMin: 89, genero: ["COMÉDIA", "AÇÃO"]},
    {id: 2, nome: "Rápidos e Intizicados", duracaoMin: 101, genero: ["COMÉDIA", "AVENTURA"]},
    {id: 3, nome: "Florianópolis: Ilha da Magia", duracaoMin: 84, genero: ["DOCUMENTÁRIO", "COMÉDIA"] },
    {id: 4, nome: "Jogo da Cadeira Real", duracaoMin: 50, genero: ["FICÇÃO/FANTASIA", "AVENTURA", "AÇÃO"], temp: 6},
    {id: 5, nome: "Invocação do Infortúnio", duracaoMin: 109, genero: ["TERROR", "SUSPENSE", "FICÇÃO/FANTASIA"]},
    {id: 6, nome: "Round 12: O Dobro ou Nada", duracaoMin: 45, genero: ["AÇÃO", "FICÇÃO/FANTASIA", "SUSPENSE"], temp: 2},
    {id: 7, nome: "Dorama", duracaoMin: 25, genero: ["SUSPENSE", "AVENTURA"], temp: 3},
    {id: 8, nome: "A Curva da Chinela de Mainha", duracaoMin: 75, genero: ["TERROR", "DOCUMENTÁRIO"]}
];

function mostrarCatalogo(){
    catalogo.forEach((producao) => {
        let conteudo = (producao.temp != null) ? `Série - Nome: ${producao.nome}\nDuração: ${producao.duracaoMin}\nGênero: ${producao.genero}\nTemporadas: ${producao.temp}.\n` : `Filme - Nome: ${producao.nome}\nDuração: ${producao.duracaoMin}\nGênero: ${producao.genero}\n\n`;
        console.log(conteudo);
    });
}

module.exports = {catalogo, mostrarCatalogo};