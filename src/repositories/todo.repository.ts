import { pool } from "../lib/db.js";
import { todoRouter } from "../routes/todos.routes.js";
import type { Todo } from "../types/todo.js";

type TodoRow = Todo

export async function insertTodoToDb (title: string): Promise<Todo> {
    const result = await pool.query<TodoRow>(
        `
       INSERT INTO todos (title) VALUES ($1) RETURNING id, title, completed
        `,[title])
    return result.rows[0]
}

export async function fetchTodos (): Promise<Todo[]> {
    const result = await pool.query<TodoRow>(
        `
        SELECT id, title, completed, created_at, updated_at FROM todos
        ORDER BY created_at DESC
        `
    )
    return result.rows
}

export async function findTodoById (todoId: string): Promise<Todo|null> {
    const result = await pool.query<TodoRow>(
        `
        SELECT id, title, completed, created_at, updated_at FROM todos
        WHERE id = $1
        `,[todoId]
    )
    return result.rows[0] ?? null
}

export async function updateTodoTitleInDb (
    todoId: string,
    updatedTitle: string
): Promise<Todo|null> {
    const result = await pool.query<TodoRow> (
        `
        UPDATE todos
        SET title = $1, updated_at = NOW()
        WHERE id = $2
        RETURNING *
        `, [updatedTitle, todoId]
    )
    return result.rows[0] ?? null
}

export async function updateTodoStatusInDb (todoId: string): Promise<Todo|null> {
    const result = await pool.query<TodoRow> (
        `
        UPDATE todos
        SET completed = NOT completed, updated_at = NOW()
        WHERE id = $1
        RETURNING *
        `, [todoId]
    )
    return result.rows[0] ?? null
}


export async function deleteTodoInDb (todoId: string): Promise<boolean> {
    const result = await pool.query(
        `
            DELETE FROM todos
            WHERE id = $1
        `, [todoId]
    )
    return (result.rowCount ?? 0) > 0
}

