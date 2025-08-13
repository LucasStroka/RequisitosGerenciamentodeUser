const users = require("../data/users")
const askQuestion = require("./askQuestion")
const list = require("./listUsers")

async function remove() {
    console.clear()
    console.log("\n       Remoção de Usuario");
    list()

    let id = parseInt(await askQuestion("Selecione o ID: "))
    let indexID = 0
    for (let i = 0; i < users.length; i++) {
        if (users[i].id == id) {indexID = i;}
    }

    let sn = await askQuestion(`\nVocê tem Certeza que Deseja Deletar este Usuario? (S/N) `)
    if (sn.toLowerCase() === "s") {
        users.splice(indexID, 1)
        console.log("Usuario Deletado...");
    } else {console.log("Remoção de Usuario Cancelada...");}
        
    
}

module.exports = remove;

// Remoção de Contato
// TODO/- Permitir remoção pelo ID
// TODO/- Mensagem de Confirmação