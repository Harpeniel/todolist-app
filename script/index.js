import {cloneTemplate, displayProgressBar, displayMessage, onUpdateStorage } from "./functions.js"

const addInput = document.querySelector('#input__add')
const addBtn = document.querySelector('#input__btn')
const todosWrapper = document.querySelector('#todos')

// filter buttons
const filterBtns = Array.from(document.querySelectorAll('#filterBtns button'))


let todosInStorage = localStorage.getItem('todos')
let todos = []
if (todosInStorage) {
    todos = JSON.parse(todosInStorage)
}

displayTodos(todos)
displayProgressBar(todos)


/**
 * @typedef Todo
 * @property {number} id
 * @property {string} title
 * @property {boolean} completed
 */

/**
 * 
 * @param {Todo[]} todos 
 */
function displayTodos (todos) {
    todosWrapper.innerHTML = ''
    for (const t of todos) {
        todosWrapper.append(createTodoElt(t))
    }
}

/**
 * @param {Todo} todo 
 * @return {HTMLElement}
 */
function createTodoElt (todo) {
    const strId = todo.id.toString()
    const todoElt = cloneTemplate('todoItem').firstElementChild
    const label = todoElt.querySelector('label')
    label.innerText = todo.title
    label.setAttribute('for',strId)
    const checkbox = todoElt.querySelector('input')
    checkbox.setAttribute('id', strId)
    if (todo.completed) {
        checkbox.setAttribute('checked', '')
        todoElt.classList.add('done')
    } else {
        checkbox.removeAttribute('checked')
        todoElt.classList.remove('done')
    }
    checkbox.addEventListener('change', () => { 
        if (checkbox.checked) {
            checkbox.setAttribute('checked', '')
            todoElt.classList.add('done')
        } else {
            checkbox.removeAttribute('checked')
            todoElt.classList.remove('done')

        }
        todo.completed = !todo.completed

        displayProgressBar(todos)
        onUpdateStorage(todos)

    })


    const deleteBtn = todoElt.querySelector('#deleteBtn')
    deleteBtn.addEventListener('click', () => {
        const addBtn = document.querySelector('#input__btn')
        addBtn.innerText = 'Add'
        todos = todos.filter(t => t.id !== todo.id)
        displayProgressBar(todos)
        displayMessage('Task deleted !', 'success')
        onUpdateStorage(todos)
        todoElt.remove()
    })

    const editBtn = todoElt.querySelector('#editBtn')
    editBtn.addEventListener('click', () => {
        todoElt.setAttribute('data-on-edit', 'true')
        const addInput = document.querySelector('#input__add')
        addInput.value = todo.title
        const addBtn = document.querySelector('#input__btn')
        addBtn.innerText = 'Edit'
    })
    return todoElt
}


// Event Listener
addBtn.addEventListener('click', e => {
    e.preventDefault()
    if (addInput.value.trim() === '') {
        displayMessage('Enter a valid input !', 'error')
        return
    }
    if (addBtn.innerText === 'Edit') {
        const todoToEdit = todosWrapper.querySelector('div[data-on-edit="true"]')
        const todoToEditTitle = todoToEdit.querySelector('label')
        todoToEditTitle.innerText = addInput.value
        displayMessage('Task edited !', 'success')
        todoToEdit.removeAttribute('data-on-edit')
        addBtn.innerText = 'Add'
        const todoToEditId = todoToEdit.querySelector('input').getAttribute('id')
        todos = todos.map(t => {
            if (t.id === Number(todoToEditId)) {
                return {
                    ...t,
                    title: addInput.value
                    
                }
            }
            return t
        })
        onUpdateStorage(todos)
        displayTodos(todos)
        return
    }

    const todo = {
        id: Date.now(),
        title: addInput.value,
        completed: false
    }
    const todoElt = createTodoElt(todo)
    
    addInput.value = ''
    todosWrapper.prepend(todoElt)
    displayMessage('Task added !', 'success')

    todos.unshift(todo)
    displayProgressBar(todos)
    onUpdateStorage(todos)
})

// Filtered Buttons
for (let btn of filterBtns) {
    btn.addEventListener('click', () => {
        btn.parentElement.querySelector('.active').classList.remove('active')
        btn.classList.add('active')

        if (btn.dataset.filter === 'all') {
            todosWrapper.classList.remove('hide-todos')
            todosWrapper.classList.remove('hide-dones')
        } else if (btn.dataset.filter === 'todo') {
            todosWrapper.classList.remove('hide-todos')
            todosWrapper.classList.add('hide-dones')
          
        } else if (btn.dataset.filter === 'done') {
            todosWrapper.classList.remove('hide-dones')
            todosWrapper.classList.add('hide-todos')
        }
    })
}








