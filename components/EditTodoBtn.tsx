"use client"
import React, { useState } from 'react'
import { Button } from './ui/button'
import { PenIcon } from 'lucide-react'
import EditTodoDailog from './EditTodoDailog'

type Props = {
  title: string;
  description: string;
  complete: boolean;
  id: string
}

const EditTodoBtn = ({ title, complete, description, id }: Props) => {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <>
      <Button variant={"secondary"} size={"icon"} onClick={() => setIsOpen(true)}>
        <PenIcon />
      </Button>
      <EditTodoDailog title={title} description={description} complete={complete} id={id} setIsOpen={setIsOpen} isOpen={isOpen} />


    </>
  )
}

export default EditTodoBtn