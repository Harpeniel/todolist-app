
/**
 * 
 * @param {string} templateId 
 * @return {HTMLElement}
 */
export function cloneTemplate(templateId) {
    return document.getElementById(templateId).content.cloneNode(true)
}

/**
 * 
 * @param {string} message 
 * @param {string} type 
 */
export function displayMessage(message, type) {
    const messageElt = document.querySelector('.message')
    messageElt.innerText = message
    messageElt.classList.add(type)
    messageElt.classList.remove('hidden')
    const t = setTimeout(() => {
        messageElt.classList.add('hidden')
        messageElt.classList.remove(type)
    }, 2000)
}
/**
 * 
 * @param {Todo[]} todos 
 */
export function displayProgressBar(todos) {
    if (document.querySelector('.progress-bar')) {
        const progressBar = document.querySelector('.progress-bar')
        const progressText = document.querySelector('.progress-text')
        if (todos.length !== 0) {
            const completedTodos = todos.filter(t => t.completed)
            const progressBarWidth = `${(completedTodos.length / todos.length) * 100}%`
            const taskTerminaison = todos.length <= 1 ? 'task' : 'tasks'
            
            progressText.innerText = `${completedTodos.length} / ${todos.length} ${taskTerminaison} completed`
            progressBar.style.width = progressBarWidth
    
        } else {
            progressText.innerText = `No tasks`
            progressBar.style.width = '0%'
        }
    } else {
        const progressBox = cloneTemplate('progressBox')
        const progressBar = progressBox.querySelector('.progress-bar')
        const progressText = progressBox.querySelector('.progress-text')
        if (todos.length !== 0) {
            const completedTodos = todos.filter(t => t.completed)
            const progressBarWidth = `${(completedTodos.length / todos.length) * 100}%`
            const taskTerminaison = todos.length <= 1 ? 'task' : 'tasks'
            
            progressText.innerText = `${completedTodos.length} / ${todos.length} ${taskTerminaison} completed`
            progressBar.style.width = progressBarWidth
            
        } else {
            progressText.innerText = `No tasks`
            progressBar.style.width = '0%'
            
        }
        const container = document.querySelector('.container')
        container.append(progressBox)
    }
}


/**
 * 
 * @param {Todo[]} todos 
 */
export function onUpdateStorage(todos) {
    localStorage.setItem('todos', JSON.stringify(todos))
}