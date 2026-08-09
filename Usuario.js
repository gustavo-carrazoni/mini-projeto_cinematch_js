//Classe Usuário
const prompt = require('prompt-sync')({ sigint: true });
const { Conteudo } = require('./Conteudo');


class Usuario{
    constructor(email, nome, idade, genero){
        this.email = email;
        this.nome = nome;
        this.idade = idade;
        this.genero = genero;
    }

    calcularCompatb(catalogo){
        let userGeneros = [];
        let qtdCompativel = 0;
        let compatbUser;
        let generosCompativeis = [];
        let generosNaoExplor = [];
        let compatbs = [];

        this.genero.forEach((genero) => userGeneros.push(genero));

        catalogo.forEach((producao) => {
            qtdCompativel = 0;

            producao.genero.forEach((i) => {
                if(userGeneros.includes(i)){
                    qtdCompativel++;
                }
            });

            compatbUser = Number((qtdCompativel / producao.genero.length) * 100).toFixed(0);
            // console.log(`\n${producao.nome} - Compatibilidade com o usuário: ${compatbUser}%.`);

            compatbs.push({id: producao.id, compatb: compatbUser});
        });
        
        return compatbs;
    };

    alterarGeneros(){
        
            console.log('Quais os gêneros que você mais gosta?\nDepois de salvar suas escolhas, digite 0 para sair:')
            console.log("Digite o nº do gênero para adicionar às suas preferências: \n1-Ação, 2-Aventura, 3-Comédia, 4-Documentário, 5-Ficção/Fantasia, 6-Suspense, 7-Terror\n 0-Sair: ");
            
            let generosSelect=[];//Arrays para armazenar as preferências selecionadas do usuário
            let escolhas=[];
            let sair = false;    
            do{
                
                const valorDigitado = prompt('', {echo:''});
                
                if (escolhas.includes(valorDigitado)) {
                    console.log('Gênero já adicionado.')
                    console.log(`Preferências de ${this.nome.charAt(0).toLocaleUpperCase()+this.nome.slice(1)}: ${generosSelect.map(gen => gen.toLocaleLowerCase().charAt(0).toUpperCase() + gen.toLocaleLowerCase().slice(1))}`);
                }else{
                    escolhas.push(valorDigitado);
                    
                    switch (valorDigitado){
                        case "1":
                            generosSelect.push('AÇÃO');
                            console.log(`Preferências de ${this.nome.charAt(0).toLocaleUpperCase()+this.nome.slice(1)}: ${generosSelect.map(gen => gen.toLocaleLowerCase().charAt(0).toUpperCase() + gen.toLocaleLowerCase().slice(1))}`);
                            break;
                        case "2":
                            generosSelect.push('AVENTURA');
                            console.log(`Preferências de ${this.nome.charAt(0).toLocaleUpperCase()+this.nome.slice(1)}: ${generosSelect.map(gen => gen.toLocaleLowerCase().charAt(0).toUpperCase() + gen.toLocaleLowerCase().slice(1))}`);
                            break;
                        case "3":
                            generosSelect.push('COMÉDIA');
                            console.log(`Preferências de ${this.nome.charAt(0).toLocaleUpperCase()+this.nome.slice(1)}: ${generosSelect.map(gen => gen.toLocaleLowerCase().charAt(0).toUpperCase() + gen.toLocaleLowerCase().slice(1))}`);
                            break;
                        case "4":
                            generosSelect.push('DOCUMENTÁRIO');
                            console.log(`Preferências de ${this.nome.charAt(0).toLocaleUpperCase()+this.nome.slice(1)}: ${generosSelect.map(gen => gen.toLocaleLowerCase().charAt(0).toUpperCase() + gen.toLocaleLowerCase().slice(1))}`);
                            break;
                        case "5":
                            generosSelect.push('FICÇÃO/FANTASIA');
                            console.log(`Preferências de ${this.nome.charAt(0).toLocaleUpperCase()+this.nome.slice(1)}: ${generosSelect.map(gen => gen.toLocaleLowerCase().charAt(0).toUpperCase() + gen.toLocaleLowerCase().slice(1))}`);
                            break;
                        case "6":
                            generosSelect.push('SUSPENSE');
                            console.log(`Preferências de ${this.nome.charAt(0).toLocaleUpperCase()+this.nome.slice(1)}: ${generosSelect.map(gen => gen.toLocaleLowerCase().charAt(0).toUpperCase() + gen.toLocaleLowerCase().slice(1))}`);
                            break;
                        case "7":
                            generosSelect.push('TERROR');
                            console.log(`Preferências de ${this.nome.charAt(0).toLocaleUpperCase()+this.nome.slice(1)}: ${generosSelect.map(gen => gen.toLocaleLowerCase().charAt(0).toUpperCase() + gen.toLocaleLowerCase().slice(1))}`);
                            break;
                        case "0":
                            this.genero = generosSelect;
                            console.log('Preferências salvas no seu cadastro.\n')
                            sair = true;
                            break;
                        default:
                            console.log('Valor inválido. Digite um número correspondente a algum gênero:\n');
                    }
                }
            
            }while(!sair)
    }
}

module.exports = Usuario;