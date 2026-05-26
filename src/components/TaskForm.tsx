import { useState } from 'react'
import type { FormEvent } from 'react'
import type { TaskInput } from '../lib/types'

type TaskFormProps = {
  onSubmit: (input: TaskInput) => void
}

const MAX_TITLE_LENGTH = 100

export default function TaskForm({ onSubmit }: TaskFormProps) {
  const [title, setTitle] = useState('')

  const trimmedTitle = title.trim()
  const isEmpty = trimmedTitle.length === 0
  const isTooLong = title.length > MAX_TITLE_LENGTH
  const isSubmitDisabled = isEmpty || isTooLong

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (isSubmitDisabled) {
      return
    }

    onSubmit({
      title: trimmedTitle,
      dueDate: null,
    })

    setTitle('')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="space-y-1">
        <label htmlFor="task-title" className="block text-sm font-medium">
          과제명
        </label>

        <input
          id="task-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="w-full rounded-md border px-3 py-2"
        />

        {isTooLong && (
          <p role="alert" className="text-sm text-red-600">
            과제명은 100자 이하여야 합니다.
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitDisabled}
        className="rounded-md bg-black px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        저장
      </button>
    </form>
  )
}