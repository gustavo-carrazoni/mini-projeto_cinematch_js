//Catalogo de Conteúdos

const catalogo = [
    {id: 0, nome: "De Volta ao Trampo", duracaoMin: 96, genero: ["AÇÃO", "AVENTURA"], direcao: "Christian Novan"},
    {id: 1, nome: "Se Tomar, Não Junta os Panos!", duracaoMin: 89, genero: ["COMÉDIA", "AÇÃO"], direcao: "Marlo Uai"},
    {id: 2, nome: "Rápidos e Intizicados", duracaoMin: 101, genero: ["COMÉDIA", "AVENTURA"], direcao: "Valter Sallio"},
    {id: 3, nome: "Florianópolis: Ilha da Magia", duracaoMin: 84, genero: ["DOCUMENTÁRIO", "COMÉDIA"], direcao: "Mané Darci"},
    {id: 4, nome: "Jogo da Cadeira Real", duracaoMin: 50, genero: ["FICÇÃO/FANTASIA", "AVENTURA", "AÇÃO"], temp: 6},
    {id: 5, nome: "Invocação do Infortúnio", duracaoMin: 109, genero: ["TERROR", "SUSPENSE", "FICÇÃO/FANTASIA"], direcao:'Estevio Derrubacerveja'},
    {id: 6, nome: "Round 12: O Dobro ou Nada", duracaoMin: 45, genero: ["AÇÃO", "FICÇÃO/FANTASIA", "SUSPENSE"], temp: 2},
    {id: 7, nome: "Dorama", duracaoMin: 25, genero: ["SUSPENSE", "AVENTURA"], temp: 3},
    {id: 8, nome: "A Curva da Chinela de Mainha", duracaoMin: 75, genero: ["TERROR", "DOCUMENTÁRIO"], direcao: 'Lázaro Cipós'}
];

let usuarios = [];

module.exports = {catalogo, usuarios};

