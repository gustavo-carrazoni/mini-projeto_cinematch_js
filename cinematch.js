const prompt = require('prompt-sync')({ sigint: true });
const Usuario = require('./Usuario');
const {catalogo, usuarios} = require('./catalogo');
const {primeiraMaiusc, nomeMaiusc, listarFilmes, listarSeries, delay} = require('./functions');
const {Conteudo, Filme, Serie} = require('./Conteudo');


let fecharCinematch = false;

async function main(){

    //Variáveis controle da app
    let fecharMenuInterativo = false;

    console.log('* Bem-vindo ao CinematchJS! *');
    const user0 = new Usuario(); //Instancia novo usuário

    do{
    //Início da execução do Menu Boas-Vindas
        console.log('Você é novo por aqui?');
        const email = prompt('Digite seu e-mail: ');
        const emailMaiusc = email.toLocaleUpperCase();    
        await delay(2000);

            if(emailMaiusc !== user0.email){
                    
                //Cadastro de usuário
                user0.email = emailMaiusc;
                console.log('Parabéns! Você entrou na maior plataforma de streaming do sul do país.\n Temos indicações personalizadas e prontas para te entreter!');
                console.log('\nVamos concluir seu cadastro para te conhecermos melhor:')
                user0.nome = prompt('Como você se chama? ').toLocaleLowerCase();
                user0.idade = Number(prompt('Qual é a sua idade? '));
                
                user0.alterarGeneros();

            }else{
                
                console.log(`\nQue bom recebê-lo aqui novamente, ${nomeMaiusc(user0.nome)}!`)
            }

        
            console.log(`\nConfira seus dados:\nNome: ${nomeMaiusc(user0.nome)}, \nIdade: ${user0.idade}, \nE-mail: ${user0.email.toLocaleLowerCase()}\nGêneros preferidos: ${primeiraMaiusc(user0.genero)}`);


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
                        
                        
                        if(altaCompatb.length != 0){
                            altaCompatb.forEach((u) => {
                                const prod = catalogo.find( i => i.id === u.id );
                                
                                if(prod != undefined){
                                    console.log('Sabemos exatamente o que você procura! Assista ao título a seguir:');
                                    console.log(`\nNome: ${prod.nome} - Duração: ${prod.duracaoMin}\nGêneros: ${primeiraMaiusc(prod.genero)}\nCompatibilidade: ${u.compatb}%`);
                                }
                            });
                        }else{
                            console.log('Não encontrei nada com suas preferências exatas.\nMas tenho certeza de que você encontrará algo em nosso catálogo completo!\nConheça nossos títulos abaixo: ');
                            console.log('\n|| ----- Catálogo de Conteúdo ----- ||');
                            console.log('Listando títulos do catálogo...')
                            listarFilmes(catalogo);
                            await delay(4000);
                            listarSeries(catalogo);
                            await delay(4000);
                        }
                        
                        if(mediaCompatb.length != 0){
                            
                            console.log('\nExperimente também estes títulos. Acreditamos que você pode se interessar:');
                            mediaCompatb.forEach((u) => {
                                const prod = catalogo.find( i => i.id === u.id );
                        
                                if(prod != undefined){
                                    console.log(`\nNome: ${prod.nome} - Duração: ${prod.duracaoMin}\nGêneros: ${primeiraMaiusc(prod.genero)}\nCompatibilidade: ${u.compatb}%`);
                                }
                            });
                        }
                        break;
                    case "2":
                        //Mostrar array completo de filmes e séries
                        const filmeOuSerie = prompt('O que você procura hoje? Digite 1-Filmes ou 2-Séries: ', {echo: ''});
                        if(filmeOuSerie === "1"){
                            console.log('\n|| ----- Catálogo de Filmes ----- ||');
                            console.log('Listando títulos do catálogo...');
                            listarFilmes(catalogo);
                            await delay(4000);
                        }else if(filmeOuSerie === "2"){
                            console.log('\n|| ----- Catálogo de Séries ----- ||');
                            console.log('Listando títulos do catálogo...')
                            listarSeries(catalogo);
                            await delay(4000);
                        }else{
                            console.log('\nValor inválido. Tente novamente.');
                        }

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
}

main();
