const prompt = require('prompt-sync')({ sigint: true });
const Usuario = require('./Usuario');
const {catalogo, mostrarCatalogo} = require('./Catalogo');

//Variáveis controle da app
let fecharCinematch = false;
let fecharMenuInterativo = false;

console.log('* Bem-vindo ao CinematchJS! *');
const user0 = new Usuario(); //Instancia novo usuário

//Início da execução do Menu Boas-Vindas
    do{
        console.log('Você é novo por aqui?');
        const email = prompt('Digite seu e-mail: ');
        const emailMaiusc = email.toUpperCase();    

        let generosSelect=[];//Arrays para armazenar as preferências selecionadas do usuário
        let escolhas=[];

        //PENDENTE - Criar validação de cadastro existente / Criar validação de cadastro admin
        if(emailMaiusc !== user0.email){
                   
            //Cadastro de usuário
            user0.email = emailMaiusc;
            console.log('Parabéns! Você entrou na maior plataforma de streaming do sul do país, com indicações personalizadas e prontas para te entreter!');
            console.log('Vamos concluir seu cadastro para te conhecermos melhor:')
            user0.nome = prompt('Como você se chama? ');
            user0.idade = Number(prompt('Qual é a sua idade? '));
            console.log('O que você prefere? Digite o número correspondente: 1-Filmes  2-Series');
            user0.preferencia = prompt('', {echo: ''});
            console.log('Quais os gêneros que você mais gosta?\nDepois de salvar suas escolhas, digite 0 para sair:')
            console.log("Digite o nº do gênero para adicionar às suas preferências: \n1-Ação, 2-Aventura, 3-Comédia, 4-Documentário, 5-Ficção/Fantasia, 6-Suspense, 7-Terror\n 0-Sair: ");
            
    
            console.log(`\nConfira seus dados:\nNome: ${user0.nome}, \nIdade: ${user0.idade}, \nE-mail: ${user0.email}\nGêneros preferidos: ${generosSelect.join(', ')}`);
            
            let sair = false;    
            do{
                
                const valorDigitado = prompt('', {echo:''});
                
                if (escolhas.includes(valorDigitado)) {
                    console.log('Gênero já adicionado.')
                    console.log(`Preferências de ${user0.nome}: ${generosSelect.join(', ')}`);
                }else{
                    escolhas.push(valorDigitado);
                    
                    switch (valorDigitado){
                        case "1":
                            generosSelect.push('AÇÃO');
                            console.log(`Preferências de ${user0.nome}: ${generosSelect.join(', ')}`);
                            break;
                        case "2":
                            generosSelect.push('AVENTURA');
                            console.log(`Preferências de ${user0.nome}: ${generosSelect.join(', ')}`);
                            break;
                        case "3":
                            generosSelect.push('COMÉDIA');
                            console.log(`Preferências de ${user0.nome}: ${generosSelect.join(', ')}`);
                            break;
                        case "4":
                            generosSelect.push('DOCUMENTÁRIO');
                            console.log(`Preferências de ${user0.nome}: ${generosSelect.join(', ')}`);
                            break;
                        case "5":
                            generosSelect.push('FICÇÃO/FANTASIA');
                            console.log(`Preferências de ${user0.nome}: ${generosSelect.join(', ')}`);
                            break;
                        case "6":
                            generosSelect.push('SUSPENSE');
                            console.log(`Preferências de ${user0.nome}: ${generosSelect.join(', ')}`);
                            break;
                        case "7":
                            generosSelect.push('TERROR');
                            console.log(`Preferências de ${user0.nome}: ${generosSelect.join(', ')}`);
                            break;
                        case "0":
                            user0.genero = generosSelect;
                            console.log('Preferências salvas no seu cadastro.\n')
                            sair = true;
                            break;
                        default:
                            console.log('Valor inválido. Digite um número correspondente a algum gênero:\n');
                    }
                }
            
            }while(!sair)

        }

        console.log(`\nConfira seus dados:\nNome: ${user0.nome}, \nIdade: ${user0.idade}, \nE-mail: ${user0.email}\nGêneros preferidos: ${generosSelect.join(', ')}`);

    fecharMenuInterativo = false;
    while(!fecharMenuInterativo){
        console.log('\n\n||*****  CINEMATCH JS *******||');
        console.log('Menu de Entrada - Escolha uma opção:\n1 - Mostrar recomendações\n2 - Mostrar catálogo completo\n3 - Alterar minhas preferências\n4 - Alterar usuário\n0 - Sair do aplicativo');
        let selecaoMenu = prompt('', {echo: ''});

        switch(selecaoMenu){
            case "1":
                //Criar cálculo de recomendações
                user0.calcularCompatb(catalogo);
                break;
            case "2":
                //Mostrar array completo de filmes e séries
                console.log('\n|| ----- Catálogo de Conteúdos ----- ||')
                mostrarCatalogo();
                break;
            case "3":
                //Executar função de escolha de gêneros novamente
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