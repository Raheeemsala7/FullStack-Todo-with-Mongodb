"use client"
import React, { useTransition } from 'react'
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from './ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from './ui/form'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { TodoSchema, TodoSchemaType } from '@/lib/zodSchema'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { Loader2 } from 'lucide-react'
import { UpdateTodo } from '@/app/actions/todo'

type Props = {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void
    title: string;
    description?: string | null
    complete: boolean
    id:string
}

const EditTodoDailog = ({ isOpen, setIsOpen, title, description, complete , id }: Props) => {

    const [isPending, setTransition] = useTransition()
    const router = useRouter()

    const form = useForm<TodoSchemaType>({
        resolver: zodResolver(TodoSchema),
        defaultValues: {
            title,
            description: description || "",
            complete
        },
    })

    const onSubmit = async (values: TodoSchemaType) => {
        setTransition(async () => {
            const { complete, title, description } = values
            const result = await UpdateTodo(
                id,
                {
                title: title,
                description: description,
                complete: complete,
            })

            if (result.status === 200) {
                toast.success("Successfully Todo created")
                setIsOpen(false)
                form.reset()
                router.refresh()
            } else {
                toast.error(result.message)
            }
        })

    }

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>

            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Create Todos</DialogTitle>
                    <DialogDescription>
                        let's go create todos
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
                        <FormField
                            control={form.control}
                            name='title'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Title</FormLabel>
                                    <FormControl>
                                        <Input placeholder='enter title' {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="outline">Cancel</Button>
                            </DialogClose>
                            <Button type="submit" disabled={isPending}>
                                {isPending ? <>
                                    <Loader2 className='animate-spin transition-colors' />
                                    creating...
                                </> : "Create Todo"}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}

export default EditTodoDailog