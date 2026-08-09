const prompt = require('prompt-sync')({ sigint: true });
const Usuario = require('./Usuario');
const {catalogo, carregarCatalogoFilmes, carregarCatalogoSeries} = require('./catalogo');
const {Conteudo, Filme, Serie} = require('./Conteudo');

//Variáveis controle da app
let fecharCinematch = false;
let fecharMenuInterativo = false;

console.log('* Bem-vindo ao CinematchJS! *');
const user0 = new Usuario(); //Instancia novo usuário

//Início da execução do Menu Boas-Vindas
do{
    console.log('Você é novo por aqui?');
    const email = prompt('Digite seu e-mail: ');
    const emailMaiusc = email.toLocaleUpperCase();    
    
        //PENDENTE - Criar validação de cadastro existente / Criar validação de cadastro admin
        if(emailMaiusc !== user0.email){
                   
            //Cadastro de usuário
            user0.email = emailMaiusc;
            console.log('Parabéns! Você entrou na maior plataforma de streaming do sul do país, com indicações personalizadas e prontas para te entreter!');
            console.log('Vamos concluir seu cadastro para te conhecermos melhor:')
            user0.nome = prompt('Como você se chama? ').toLocaleLowerCase();
            user0.idade = Number(prompt('Qual é a sua idade? '));
            
            user0.alterarGeneros();

        }else{
            console.log(`Que bom recebê-lo aqui novamente, ${user0.nome.charAt(0).toLocaleUpperCase()+user0.nome.slice(1)}!`)
        }

    
        console.log(`\nConfira seus dados:\nNome: ${user0.nome.charAt(0).toLocaleUpperCase()+user0.nome.slice(1)}, \nIdade: ${user0.idade}, \nE-mail: ${user0.email.toLocaleLowerCase()}\nGêneros preferidos: ${user0.genero.map(gen => gen.toLocaleLowerCase().charAt(0).toUpperCase() + gen.toLocaleLowerCase().slice(1))}`);


        fecharMenuInterativo = false;
        while(!fecharMenuInterativo){
            console.log('\n\n||*****  CINEMATCH JS *******||');
            console.log('Menu de Entrada - Escolha uma opção:\n1 - Mostrar recomendações\n2 - Mostrar catálogo completo\n3 - Alterar minhas preferências\n4 - Alterar usuário\n0 - Sair do aplicativo');
            let selecaoMenu = prompt('', {echo: ''});

            switch(selecaoMenu){
                case "1":
                    //Criar cálculo de recomendações
                    const compatibilidades = user0.calcularCompatb(catalogo);
                    
                    const altaCompatb = compatibilidades.filter((prod) => prod.compatb > 79);
                    const mediaCompatb = compatibilidades.filter((prod) => prod.compatb >= 49 && prod.compatb < 79);
                    const baixaCompatb = compatibilidades.filter((prod) => prod.compatb < 49);
                    
                    
                    if(altaCompatb != undefined){
                        console.log('Sabemos exatamente o que você procura! Assista ao título a seguir:');
                        altaCompatb.forEach((u) => {
                            const prod = catalogo.find( i => i.id === u.id );
                            
                            if(prod != undefined){
                                console.log(`\nNome: ${prod.nome} - Duração: ${prod.duracaoMin}\nGêneros: ${prod.genero.map(gen => gen.toLocaleLowerCase().charAt(0).toUpperCase() + gen.toLocaleLowerCase().slice(1))}\nCompatibilidade: ${u.compatb}%`);
                            }
                        });
                    }
                    
                    if(mediaCompatb != undefined){
                        
                        console.log('\nExperimente também estes títulos. Acreditamos que você pode se interessar:');
                        mediaCompatb.forEach((u) => {
                            const prod = catalogo.find( i => i.id === u.id );
                    
                            if(prod != undefined){
                                console.log(`\nNome: ${prod.nome} - Duração: ${prod.duracaoMin}\nGêneros: ${prod.genero.map(gen => gen.toLocaleLowerCase().charAt(0).toUpperCase() + gen.toLocaleLowerCase().slice(1))}\nCompatibilidade: ${u.compatb}%`);
                            }
                        });
                    }
                    break;
                case "2":
                    //Mostrar array completo de filmes e séries
                    console.log('\n|| ----- Catálogo de Conteúdos ----- ||');
                    const filmes = carregarCatalogoFilmes();
                    const series = carregarCatalogoSeries();

                    filmes.forEach(i => i.mostrarResumo());

                    series.forEach(i => i.mostrarResumo());

                    break;
                case "3":
                    //Executar função de escolha de gêneros novamente
                    user0.alterarGeneros();
                    break;
                case "4":
                    //Retornar ao início
                    fecharMenuInterativo = true;
                    break;
                case "0":
                    fecharMenuInterativo = true;
                    fecharCinematch = true;
                    break;
                default:
                    console.log('Entrada inválida. Selecione uma opção válida:\n');
            }
        }
}while(!fecharCinematch);