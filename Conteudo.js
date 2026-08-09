//Classes Conteúdo

class Conteudo{
    constructor(id, nome, duracaoMin, genero){
        this.id = id;
        this.nome = nome;
        this.duracaoMin = duracaoMin;
        this.genero = genero;
    }
}

class Filme extends Conteudo{
    constructor(id, nome, duracaoMin, genero, direcao){
        super(id, nome, duracaoMin, genero);
        this.direcao = direcao;
    }

    mostrarResumo(){
        console.log(`Filme - Nome: ${this.nome}\nDuração: ${this.duracaoMin}\nGênero: ${this.genero.map(gen => gen.toLocaleLowerCase().charAt(0).toUpperCase() + gen.toLocaleLowerCase().slice(1))}\nDireção: ${this.direcao}\n\n`);
    }
}

class Serie extends Conteudo{
    constructor(id, nome, duracaoMin, genero, temp){
        super(id, nome, duracaoMin, genero);
        this.temp = temp;
    }

    mostrarResumo(){
        console.log(`Serie - Nome: ${this.nome}\nDuração Ep.: ${this.duracaoMin}\nGênero: ${this.genero.map(gen => gen.toLocaleLowerCase().charAt(0).toUpperCase() + gen.toLocaleLowerCase().slice(1))}\nTemporadas: ${this.temp}\n\n`);
    }
}

module.exports = {Conteudo, Filme, Serie};