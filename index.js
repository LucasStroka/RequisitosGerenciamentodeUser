const askQuestion = require("./utils/askQuestion")
const cadastro = require("./utils/cadastroUser")
const edit = require("./utils/editUser")
const list = require("./utils/listUsers")
const remove = require("./utils/removeUser")

async function mainMenu() {
    let cond = true
    while (cond) {
        let menuSelect = parseInt(await askQuestion(`
            Gerenciamento de Usuario
        1. Cadastro Usuario
        2. Listar Usuarios
        3. Editar Usuario
        4. Remover Usuario
        5. Sair
        `))

        switch (menuSelect) {
            case 1: await cadastro(); break;
            case 2: await list(); break;
            case 3: await edit(); break;
            case 4: await remove(); break;
            case 5: console.log("Saindo..."); cond = false; break;
            default:
                console.log("Selecione outra opção...");
                break;
        }
    }
}

mainMenu()

//TODO / Remover Indice Duplicado apos apagar