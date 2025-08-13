const askQuestion = require("./askQuestion")
const users = require("../data/users")
const randomID = require("./randomID")

async function cadastro() {
    console.log("Iniciando Cadastro...\n");
    let id = randomID()
    let nome = await askQuestion("Digite o Nome do Usuario: ")
    let telefone = await askQuestion("Digite o Telefone do Usuario(NNNN-NNNN): ")
    let email = await askQuestion("Digite o Email do Usuario: ")

    for (let i = 0; i < users.length; i++) {
        if (email === users[i].email) {
            email = await askQuestion("Email Invalido! Digite o Email Novamente: ")
        }
    }
    
    users.push({id, nome, telefone, email})
}
//    {id : 1, nome: 'Alice', telefone: '1234-5678', email: 'alice@example.com'},
module.exports = cadastro;


// Cadastro de Usuario
//TODO/ - Deve ser gerado um id sequencial para da usuario
//TODO/ - Deve ser adicionado o e-mail, nome e uma lista de telefones do usuário
//TODO/ - Exibir mensagem de erro em caso de e-mail duplicado
