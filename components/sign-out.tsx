"use client"

import { useTransition } from "react"
import { Button } from "./ui/button"
import { useRouter } from "next/navigation"
import { signOut } from "@/lib/auth-client"
import { toast } from "sonner"
import { Loader2, LogOutIcon } from "lucide-react"



export const SignOutButton = () => {
    const [isPending, startTransition] = useTransition()
    const router = useRouter()



    function handelClick() {
        startTransition(async () => {
            await signOut({
                fetchOptions: {
                    onError: (ctx) => { toast.error(ctx.error.message) },
                    onRequest: () => { },
                    onSuccess: () => { toast.success("Successfully signed out") },
                }
            })
            router.push("/")
        })
    }


    return <Button variant={"destructive"} onClick={handelClick} disabled={isPending}  size={"icon"} >
               
                  {isPending ? <Loader2 className="animate-spin size-4 transition-all"   /> :  <LogOutIcon />}
            </Button>


}