import { GetTodos } from '@/app/actions/todo'
import React from 'react'
import { TableCell, TableRow } from './ui/table'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { PenIcon, Trash2 } from 'lucide-react'
import DeleteButton from './DeleteTodo'
import EditTodoBtn from './EditTodoBtn'

const ListTodos = async () => {

    const { data: todos } = await GetTodos()
    return (
        <>
            {todos?.map((todo) => (
                <TableRow key={todo.id}>
                    <TableCell className="font-medium">{todo.id}</TableCell>
                    <TableCell>{todo.title}</TableCell>
                    <TableCell>
                        <Badge> Completed</Badge>
                    </TableCell>
                    <TableCell className="text-right space-x-2">
                        <EditTodoBtn title={todo.title} description={todo.description ?? ""} complete={todo.complete} id={todo.id} />
                        <DeleteButton id={todo.id} />

                    </TableCell>
                </TableRow>
            ))}
        </>
    )
}

export default ListTodos