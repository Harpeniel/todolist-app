import { cloneTemplate, displayProgressBar, displayMessage, Todo } from "./functions.js"

const addInput = document.querySelector('#input__add') as HTMLInputElement
const addBtn = document.querySelector('#input__btn') as HTMLButtonElement
const todosWrapper = document.querySelector('#todos') as HTMLElement

// filter buttons
const filterBtns = Array.from(document.querySelectorAll('#filterBtns button')) as HTMLButtonElement[]

async function displayTodos(): Promise<void> {
    const todos: Todo[] = (await (await fetch('/api/todos')).json()).data
    todosWrapper.innerHTML = ''
    for (const t of todos) {
        todosWrapper.append(createTodoElt(t))
    }
}

displayTodos()
displayProgressBar()

/**
 * @param {Todo} todo 
 * @return {HTMLElement}
 */
function createTodoElt(todo: Todo): HTMLElement {
    const strId = todo.id
    const todoElt = cloneTemplate('todoItem').firstElementChild as HTMLElement
    const label = todoElt.querySelector('label') as HTMLLabelElement
    label.innerText = todo.title
    label.setAttribute('for', strId)
    const checkbox = todoElt.querySelector('input') as HTMLInputElement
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
        await fetch(`/api/todos/${todo.id}/toggle`, {
            method: 'PATCH'
        })
        displayTodos()
        displayProgressBar()

    })


    const deleteBtn = todoElt.querySelector('#deleteBtn') as HTMLButtonElement
    deleteBtn.addEventListener('click', async () => {
        const addBtn = document.querySelector('#input__btn') as HTMLButtonElement
        addBtn.innerText = 'Add'
        try {
            const response = await fetch(`/api/todos/${todo.id}`, {
                method: 'DELETE'
            })
            if(!response.ok) {
                throw new Error('Failed to delete task')
            }
            displayProgressBar()
            displayMessage('Task deleted !', 'success')
            displayTodos()
        } catch (error) {
            console.error("Could not delete todo", error)
        }
    })

    const editBtn = todoElt.querySelector('#editBtn') as HTMLButtonElement
    editBtn.addEventListener('click', () => {
        todoElt.setAttribute('data-on-edit', 'true')
        const addInput = document.querySelector('#input__add') as HTMLInputElement
        addInput.value = todo.title
        const addBtn = document.querySelector('#input__btn') as HTMLButtonElement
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
        const todoToEditElt = todosWrapper.querySelector('div[data-on-edit="true"]') as HTMLElement
        const todoToEditTitle = todoToEditElt.querySelector('label') as HTMLLabelElement
        todoToEditTitle.innerText = addInput.value
        displayMessage('Task edited !', 'success')
        todoToEditElt.removeAttribute('data-on-edit')
        addBtn.innerText = 'Add'
        const todoToEditId = todoToEditElt.querySelector('input')!.getAttribute('id')
        
        await fetch(`/api/todos/${todoToEditId}/title`, {
            method: 'PATCH',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({title: addInput.value})
        })
        displayTodos()
        return
    }

    const todoResponse = await fetch('/api/todos',{
        method: 'POST',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({title: addInput.value})
    })
    const todo = (await todoResponse.json()).data

    addInput.value = ''

    // const todoElt = createTodoElt(todo)
    displayTodos()

    displayMessage('Task added !', 'success')

    displayProgressBar()
})

// Filtered Buttons
for (let btn of filterBtns) {
    btn.addEventListener('click', () => {
        btn.parentElement!.querySelector('.active')!.classList.remove('active')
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
