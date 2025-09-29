"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import {  SignInFormType, signInSchema } from '@/lib/zodSchema'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { tryCatch } from '@/hooks/tryCatch'
import { toast } from 'sonner'
import { useTransition } from 'react'
import { Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { SignInWithEmail } from '@/app/actions/auth/signin'


export default function LoginPage() {


    const [isPending, startTransition] = useTransition()
    const router = useRouter()

    const form = useForm<SignInFormType>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            email: "",
            password: ""
        },
    })

    const onSubmit = (values: SignInFormType) => {

        const { email, password } = values

        startTransition(async () => {
            const { data } = await tryCatch(SignInWithEmail({ email, password }))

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

            <div className="max-w-102 m-auto h-fit w-full">
                <div className="p-6">
                    <div>
                        
                        <h1 className="text-balance text-2xl font-semibold">
                            <span className="text-orico block mb-2">Welcome to Orico!</span> Welcome back to you
                        </h1>
                    </div>

                    

                    <hr className="mb-5 mt-6" />

                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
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
                            >
                            </FormField>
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
                            >
                            </FormField>

                            <Button type="submit" className='w-full' disabled={isPending}>
                                {isPending ?
                                    <Loader2 className='size-4 animate-spin transition-all' />
                                    :
                                    ""
                                }
                                Sign In
                            </Button>
                        </form>
                    </Form>
                    <div className="px-6">
                        <p className="text-muted-foreground text-sm mt-3">
                            Dont have an account ?
                            <Link className='underline' href="/auth/register"> Create account</Link>
                        </p>
                    </div>
                </div>
            </div>


        </section>
    )
}