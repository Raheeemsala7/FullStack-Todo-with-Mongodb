import { SignOutButton } from '@/components/sign-out'
import { ThemeToggle } from '@/components/theme-toggle'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import TabelTodos from '@/components/TabelTodos'
import ButtonCreateTodo from '@/components/buttonCreateTodo'

const page = async () => {

    const session = await auth.api.getSession({
        headers: await headers() // you need to pass the headers object.
    })

    const name = session?.user?.name ?? "";
    const parts = name.trim().split(" ");

    const firstChar = parts.length > 1
        ? parts[0][0] + parts[1][0]   // أول حرف من أول كلمتين
        : parts[0][0];
    return (
        <div className='w-full max-w-6xl mx-auto p-4'>
            <div className="flex items-center justify-between">
                <ThemeToggle />
                <div className="flex gap-3">
                    <Avatar>
                        <AvatarImage src="" />
                        <AvatarFallback>{firstChar}</AvatarFallback>
                    </Avatar>

                    <SignOutButton />
                </div>

            </div>
            <ButtonCreateTodo />
            <TabelTodos />
        </div>
    )
}

export default page