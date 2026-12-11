const {readFileSync, writeFileSync} = require('fs')
const { join } = require('path')
const filePath = join(__dirname, '..', 'todos.json')
let todosInStorage = JSON.parse(readFileSync(filePath, {encoding: 'utf-8'}))

/**
 * @typedef Todo 
 * @property {number} id 
 * @property {string} title
 * @property {boolean} boolean 
 * @param {Todo[]} todos 
 */
function onUpdateStorage(todos) {
    writeFileSync('todos.json', JSON.stringify(todos))
}

function getTodos() {
    const data = readFileSync(filePath, { encoding: 'utf-8' });
    return JSON.parse(data);
}

module.exports = {
    getTodos,
    onUpdateStorage
}
