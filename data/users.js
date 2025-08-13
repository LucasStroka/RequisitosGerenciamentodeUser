const randomID = require("../utils/randomID")

const users = [
    {id : randomID(), nome: 'Alice', telefone: '1234-5678', email: 'alice@email .com'},
    {id : randomID(), nome: 'Bob', telefone: '5678-1234', email: 'bob@email.com'},
    {id : randomID(), nome: 'Maria', telefone: '6641-5123', email: 'maria@email.com'}
]

module.exports = users