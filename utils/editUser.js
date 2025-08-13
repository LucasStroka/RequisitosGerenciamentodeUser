const users = require("../data/users")
const askQuestion = require("./askQuestion")
const list = require("./listUsers")

async function editUser() {
    console.clear()
    console.log("\n       Atualização de Usuario");
    list()

    let id = parseInt(await askQuestion("Selecione o ID: "))
    let indexID = 0
    for (let i = 0; i < users.length; i++) {
        if (users[i].id == id) {indexID = (users[i].id - 1);
        }
    }
    let nome = await askQuestion("Digite o Nome do Usuario: ")
    let telefone = await askQuestion("Digite o Telefone do Usuario(NNNN-NNNN): ")
    let email = await askQuestion("Digite o Email do Usuario: ")

    for (let i = 0; i < users.length; i++) {
        if (email === users[i].email) {
            email = await askQuestion("Email Invalido! Digite o Email Novamente: ")
        }
    }
    
    users[indexID] = {id, nome, telefone, email}
}

module.exports = editUser






// Busca de Usuário
// - Listar todos Usuarios com as Informações.

// Atualização
// - Solicitar o ID para edição.