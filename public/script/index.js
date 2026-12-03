import {cloneTemplate, displayProgressBar, displayMessage } from "./functions.js"

const addInput = document.querySelector('#input__add')
const addBtn = document.querySelector('#input__btn')
const todosWrapper = document.querySelector('#todos')

// filter buttons
const filterBtns = Array.from(document.querySelectorAll('#filterBtns button'))

const todosInStorageResponse =  await fetch('/todos')
const todosInStorage = await todosInStorageResponse.json()
let todos = []
if (todosInStorage) {
    todos = todosInStorage
}
displayTodos(todos)
displayProgressBar(todos)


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
 * @typedef Todo
 * @property {number} id
 * @property {string} title
 * @property {boolean} completed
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
    checkbox.addEventListener('change', async () => { 
        if (checkbox.checked) {
            checkbox.setAttribute('checked', '')
            todoElt.classList.add('done')
        } else {
            checkbox.removeAttribute('checked')
            todoElt.classList.remove('done')

        }
        todo.completed = !todo.completed
        const todoToggled = todos.find(t => t.id === todo.id)
        const toggleTodoResponse = await fetch(`/todos/${todo.id}`, {
            method: 'PATCH',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify([todoToggled, ...todos])
        })
        displayProgressBar(todos)

    })


    const deleteBtn = todoElt.querySelector('#deleteBtn')
    deleteBtn.addEventListener('click', async () => {
        const addBtn = document.querySelector('#input__btn')
        addBtn.innerText = 'Add'
        const todoDeleted = todos.find(t => t.id === todo.id)
        todos = todos.filter(t => t.id !== todo.id)
        
        const deleteTodoResponse = await fetch(`/todos/${todo.id}`, {
            method: 'DELETE',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify([todoDeleted, ...todos])
        })
        
        displayProgressBar(todos)
        displayMessage('Task deleted !', 'success')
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
addBtn.addEventListener('click', async e => {
    e.preventDefault()
    if (addInput.value.trim() === '') {
        displayMessage('Enter a valid input !', 'error')
        return
    }
    if (addBtn.innerText === 'Edit') {
        const todoToEditElt = todosWrapper.querySelector('div[data-on-edit="true"]')
        const todoToEditTitle = todoToEditElt.querySelector('label')
        todoToEditTitle.innerText = addInput.value
        displayMessage('Task edited !', 'success')
        todoToEditElt.removeAttribute('data-on-edit')
        addBtn.innerText = 'Add'
        const todoToEditId = todoToEditElt.querySelector('input').getAttribute('id')
        const todoToEdit = todos.find(t => t.id === Number(todoToEditId))
        todos = todos.map(t => {
            if (t.id === Number(todoToEditId)) {
                return {
                    ...t,
                    title: addInput.value
                    
                }
            }
            return t
        })
        const toggleTodoResponse = await fetch(`/todos/${todoToEditId}`, {
            method: 'PUT',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify([todoToEdit, ...todos])
        })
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
    const addTodoResponse = await fetch('/todos', {
        method: 'POST',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(todos)
    })
    displayProgressBar(todos)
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








