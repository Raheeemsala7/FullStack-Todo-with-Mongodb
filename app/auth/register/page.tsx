"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { RegistrationFormType, registrationSchema } from '@/lib/zodSchema'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { toast } from 'sonner'
import { useTransition } from 'react'
import { Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { tryCatch } from '@/hooks/tryCatch'
import { signUpWithEmail } from '@/app/actions/auth/signup'

export default function RegisterPage() {


    const [isPending, startTransition] = useTransition()
    const router = useRouter()

    const form = useForm<RegistrationFormType>({
        resolver: zodResolver(registrationSchema),
        defaultValues: {
            name: "",
            email: "",
            password: ""
        },
    })

    const onSubmit = (values: RegistrationFormType) => {

        const { name, email, password } = values

        startTransition(async () => {
            const { data, error } = await tryCatch(signUpWithEmail({ name, email, password }))

            console.log({ data, error })

            if (data?.status === "success") {

                toast.success(data?.message)
                router.push('/todos')

            } else {
                toast.error(data?.message)
            }

        })

    }

    return (
        <section className="bg-linear-to-b from-muted to-background flex min-h-screen px-4 ">

            <div className="max-w-92 m-auto h-fit w-full">
                <div className="p-6">
                    <div>
                        <Link
                            href="/mist"
                            aria-label="go home">
                            AI RAHEM
                        </Link>
                        <h1 className="text-balance text-xl font-semibold">
                            <span className="text-muted-foreground">Welcome to Tailark!</span> Create an Account to Get Started
                        </h1>
                    </div>

                    

                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
                            <FormField
                                control={form.control}
                                name='name'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Username</FormLabel>
                                        <FormControl>
                                            <Input placeholder='Enter your username' {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name='email'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                            <Input placeholder='Enter your email' {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name='password'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Password</FormLabel>
                                        <FormControl>
                                            <Input placeholder='Enter your Password' {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <Button type="submit" className='w-full' disabled={isPending}>
                                {isPending ?
                                    <Loader2 className='size-4 animate-spin transition-all' />
                                    :
                                    ""
                                }
                                Sign up
                            </Button>
                        </form>
                    </Form>
                    <div className="px-6">
                        <p className="text-muted-foreground text-sm mt-3">
                            Already have an account ? 
       
                                <Link className='underline' href="/auth/login"> Sign In</Link>
                        </p>
                    </div>
                </div>
            </div>


        </section>
    )
}