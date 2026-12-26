export type Todo = {
    id: string,
    title: string,
    completed: boolean,
    created_at: Date,
    updated_at: Date
}

export function cloneTemplate(templateId: string): DocumentFragment {
    return (document.getElementById(templateId) as HTMLTemplateElement).content.cloneNode(true) as DocumentFragment
}


export function displayMessage(message: string, type: string): void {
    const messageElt = document.querySelector('.message') as HTMLElement
    messageElt.innerText = message
    messageElt.classList.add(type)
    messageElt.classList.remove('hidden')
    const t = setTimeout(() => {
        messageElt.classList.add('hidden')
        messageElt.classList.remove(type)
    }, 2000)
}

export async function displayProgressBar(): Promise<void> {
    const todos: Todo[] = (await (await fetch('/api/todos')).json()).data
    if (document.querySelector('.progress-bar')) {
        const progressBar = document.querySelector('.progress-bar') as HTMLElement
        const progressText = document.querySelector('.progress-text') as HTMLElement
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
        const progressBar = progressBox.querySelector('.progress-bar') as HTMLElement
        const progressText = progressBox.querySelector('.progress-text') as HTMLElement
        if (todos.length !== 0) {
            const completedTodos = todos.filter(t => t.completed)
            const progressBarWidth = `${(completedTodos.length / todos.length) * 100}%`
            const taskTerminaison = todos.length <= 1 ? 'task' : 'tasks'
            
            progressText.innerText = `${completedTodos.length} / ${todos.length} ${taskTerminaison} completed`
            progressBar.style.width = progressBarWidth
            
            const container = document.querySelector('.container') as HTMLElement
            container.append(progressBox)
        } else {
            progressText.innerText = `No tasks`
            progressBar.style.width = '0%'
            const container = document.querySelector('.container') as HTMLElement
            container.append(progressBox)
        }
    }
}
