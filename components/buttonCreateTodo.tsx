"use client"
import React, { useState } from 'react'
import TodoDailog from '@/components/TodoDailog'
import { Button } from './ui/button'


const ButtonCreateTodo = () => {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className="flex justify-end mb-4">
            <Button onClick={() => setIsOpen(true)}>
                Create Todo
            </Button>
            <TodoDailog setIsOpen={setIsOpen} isOpen={isOpen} />
        </div>
    )
}

export default ButtonCreateTodo