const {Conteudo, Filme, Serie} = require('./Conteudo');

//Functions

function primeiraMaiusc(string){
    const palavras = string.map(gen => gen.toLocaleLowerCase().charAt(0).toUpperCase() + gen.toLocaleLowerCase().slice(1));
    return palavras;
}

function nomeMaiusc(string){
    const nome = string.toLowerCase().split(' ').map((u) => u.charAt(0).toLocaleUpperCase()+u.slice(1)).join(' ');
    return nome;
}

function carregarCatalogoFilmes(catalogo){
    const filmes = catalogo.filter((filme) => Object.keys(filme).includes('direcao'));
    let catalogoFilmes =[];
    filmes.forEach( (i) => {
        catalogoFilmes.push(new Filme(i.id, i.nome, i.duracaoMin, i.genero, i.direcao));
    });

    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(catalogoFilmes);
        }, 4000);
    });
}

function carregarCatalogoSeries(catalogo){
    const series = catalogo.filter((serie) => Object.keys(serie).includes('temp'));
    let catalogoSeries =[];
    series.forEach( (i) => {
        catalogoSeries.push(new Serie(i.id, i.nome, i.duracaoMin, i.genero, i.temp));
    });

    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(catalogoSeries);
        }, 4000);
    });
}

async function listarFilmes(catalogo){
    try{
        const filmes = await carregarCatalogoFilmes(catalogo);

        filmes.forEach(i => i.mostrarResumo());
    }catch (erro){
        const problema = erro;
        console.log('Ocorreu um problema ao carregar nosso catálogo de filmes. Por favor, tente novamente.');
        console.log(problema);
    }
}

async function listarSeries(catalogo){
    try{
        const series = await carregarCatalogoSeries(catalogo);
        
        series.forEach(i => i.mostrarResumo());
    }catch (erro){
        const problema = erro;
        console.log('Ocorreu um problema ao carregar nosso catálogo de séries. Por favor, tente novamente.');
        console.log(problema);
    }
}

function delay(t) {
  return new Promise(resolve => setTimeout(resolve, t));
}

module.exports = {primeiraMaiusc, nomeMaiusc, listarFilmes, listarSeries, delay};    