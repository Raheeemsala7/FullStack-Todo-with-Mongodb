import React from 'react'
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import ListTodos from './ListTodos'

const TabelTodos =  () => {


    return (
        <div className="mt-12">
            
            <Table>
                <TableCaption>A list of your recent invoices.</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead >id</TableHead>
                        <TableHead>title</TableHead>
                        <TableHead>status</TableHead>
                        <TableHead className="text-right">action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <ListTodos />
                </TableBody>
            </Table>
        </div>
    )
}

export default TabelTodos