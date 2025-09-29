"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { TodoSchemaType } from "@/lib/zodSchema"
import { headers } from "next/headers"


const rquierdUser = async () => {
    const session = await auth.api.getSession({
        headers: await headers() // you need to pass the headers object.
    })

    return session
}

export const CreateTodo = async ({ title, complete, description }: TodoSchemaType) => {
    const session = await rquierdUser()

    if (!session) {
        return {
            status: 401,
            message: "Unauthorized",
        }
    }

    try {
        const todo = await prisma.todos.create({
            data: {
                title,
                description,
                complete,
                userId: session.user.id,
            },
        })

        return {
            status: 200,
            data: todo,
        }
    } catch (error: any) {
        console.error("Error creating todo:", error)

        return {
            status: 500,
            message: error?.message || "Internal Server Error",
        }
    }
}




export const GetTodos = async () => {
    const session = await rquierdUser()

    if (!session) {
        return {
            status: 401,
            message: "Unauthorized",
        }
    }

    try {
        const todos = await prisma.todos.findMany({
            where: {
                userId: session.user.id, // todos بس لليوزر الحالي
            },

        })

        return {
            status: 200,
            data: todos,
        }
    } catch (error: any) {
        console.error("Error fetching todos:", error)

        return {
            status: 500,
            message: error?.message || "Internal Server Error",
        }
    }
}




export const DeleteTodo = async (id: string) => {
    const session = await rquierdUser()
    if (!session) {
        return { status: 401, message: "Unauthorized" }
    }

    try {
        await prisma.todos.delete({
            where: {
                id: id,
                userId: session.user.id
            },
        })
        return { status: 200, message: "Todo deleted successfully" }
    } catch (error) {
        console.error("DeleteTodo error:", error)
        return { status: 500, message: "Failed to delete todo" }
    }
}

export const UpdateTodo = async (
    id: string,
    { title, description, complete }: TodoSchemaType
) => {
    const session = await rquierdUser()
    if (!session) {
        return { status: 401, message: "Unauthorized" }
    }

    try {
        const updatedTodo = await prisma.todos.update({
            where: {
                id: id,
                userId: session.user.id, 
            },
            data: {
                title,
                description,
                complete,
            },
        })

        return { status: 200, data: updatedTodo }
    } catch (error: any) {
        console.error("Error updating todo:", error)
        return { status: 500, message: "Failed to update todo" }
    }
}
