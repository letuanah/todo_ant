import { Todo } from '@/types/todo.type'
import { Button, Input } from 'antd'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'

interface TaskInputProps {
  addTodo: (name: string) => void
  currentTodo: Todo | null
  finishEditTodo: (name: string) => void
}

interface FormValues {
  name: string
}

export default function TaskInput({ addTodo, currentTodo, finishEditTodo }: TaskInputProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<FormValues>({
    defaultValues: {
      name: currentTodo?.name ?? ''
    }
  })

  useEffect(() => {
    reset({
      name: currentTodo?.name ?? ''
    })
  }, [currentTodo, reset])

  const onSubmit = (values: FormValues) => {
    if (currentTodo) {
      finishEditTodo(values.name)
    } else {
      addTodo(values.name)
    }
    reset()
  }

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} style={{ width: '100%' }}>
        <div className='flex flex-col space-x-2 md:flex-row'>
          <div className='flex-1'>
            <label htmlFor='name' className='block mb-2'>
              Title
            </label>
            <Input
              id='name'
              {...register('name', {
                required: 'This field cannot be left blank.'
              })}
              placeholder="What's is the title of your todo? "
              status={errors.name ? 'error' : ''}
            />
            {errors.name && <p className='mt-1 text-sm text-red-500'>{errors.name.message}</p>}
          </div>
          <div className='flex items-end'>
            <Button htmlType='submit' variant='filled' color='default'>
              {currentTodo ? 'Done' : 'Add'}
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
