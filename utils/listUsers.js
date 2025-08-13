const users = require("../data/users")

async function list() {
    console.log("\n" + "=".repeat(70));
    
    for (let i = 0; i < users.length; i++) {
        console.log(`ID: ${users[i].id}, Nome: ${users[i].nome}, Email: ${users[i].email}, Telefone: ${users[i].telefone} `);
    }
    console.log("=".repeat(70));
    
}
//TODO/ - Listar todos Usuarios com as Informações.
// {id : 2, nome: 'Bob', telefone: '5678-1234', email: 'bob@example.com'},

module.exports = list;