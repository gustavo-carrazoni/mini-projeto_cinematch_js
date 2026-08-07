//Classe Usuário

class Usuario{
    constructor(email, nome, idade, preferencia, genero){
        this.email = email;
        this.nome = nome;
        this.idade = idade;
        this.preferencia = preferencia;
        this.genero = genero;
    }

    calcularCompatb(catalogo){
        let userGeneros = [];
        let qtdCompativel = 0;
        let compatbUser;

        this.genero.forEach((genero) => userGeneros.push(genero));

        catalogo.forEach((producao) => {
            qtdCompativel = 0;
            let genProducao = producao.genero;

            genProducao.forEach((i) => {
                if(userGeneros.includes(i)){
                    qtdCompativel++;
                }
            });

            compatbUser = Number((qtdCompativel / genProducao.length) * 100).toFixed(0);
            console.log(`\n${producao.nome} - Compatibilidade com o usuário: ${compatbUser}%.`);
            console.log(`Generos comptb: ${qtdCompativel} de um total de ${genProducao.length}.`);
        });
    }



}

module.exports = Usuario;