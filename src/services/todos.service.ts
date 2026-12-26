import { AppError } from "../errors/AppError.js";
import { deleteTodoInDb, fetchTodos, findTodoById, insertTodoToDb, updateTodoStatusInDb, updateTodoTitleInDb } from "../repositories/todo.repository.js";
import type { Todo } from "../types/todo.js";

function validateTitle (title: unknown): string {
    if (typeof title !== 'string' || !title.trim()) {
        throw new AppError(400, "Title is required")
    }
    const trimmedTitle = title.trim()
    return trimmedTitle
}

export async function createTodo (title: unknown): Promise<Todo> {
    const validTitle = validateTitle(title)
    return insertTodoToDb(validTitle)
}

export async function getTodos (): Promise<Todo[]> {
    return fetchTodos()
}

export async function getTodoById (todoId: string): Promise<Todo|null> {

    const todo =  await findTodoById(todoId)

    if (!todo) {
        throw new AppError(404, 'Todo not found')
    }
    return todo
} 

export async function updateTodoTitle (todoId: string, updatedTitle: string): Promise<Todo|null> {
    const validUpdatedTitle = validateTitle(updatedTitle)
    const todo =  await updateTodoTitleInDb(todoId, validUpdatedTitle)

    if (!todo) {
        throw new AppError(404, 'Todo not found')
    }
    return todo
}

export async function updateTodoStatus (todoId: string): Promise<Todo|null> {
    const todo = await updateTodoStatusInDb(todoId)

    if (!todo) {
        throw new AppError(404, 'Todo not found')
    }
    return todo
}

export async function deleteTodo (todoId: string): Promise<void> {
    const deletedtodo =  await deleteTodoInDb(todoId)

    if (!deletedtodo) {
        throw new AppError(404, 'Todo not found')
    }
}