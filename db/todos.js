const {readFileSync, writeFileSync} = require('fs')


let todosInStorage = JSON.parse(readFileSync('todos.json', {encoding: 'utf-8'}))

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


module.exports = {
    todosInStorage,
    onUpdateStorage
}