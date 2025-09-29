"use client"

import { DeleteTodo } from "@/app/actions/todo"
import { useRouter } from "next/navigation"
import { Button } from "./ui/button"
import { Loader2, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { useTransition } from "react"

type Props = {
    id: string
}

const DeleteButton = ({ id }: Props) => {
    const [isPending, setTransition] = useTransition()

    const router = useRouter()

    const handleDelete = async () => {
        setTransition(async () => {
            const res = await DeleteTodo(id)
            if (res.status === 200) {
                toast.success("Todo deleted")
                router.refresh() 
            } else {
                toast.error(res.message)
            }
        })
    }

    return (
        <Button
            variant="destructive"
            size="icon"
            onClick={handleDelete}
            disabled={isPending}
        >
            {isPending ? <Loader2 className="animate-spin transition-colors"/> : <Trash2 />}
        </Button>
    )
}

export default DeleteButton
