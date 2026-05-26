import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import TaskForm from '../components/TaskForm'
import type { TaskInput } from '../lib/types'

describe('TaskForm', () => {
  it('과제명을 입력하면 저장 버튼이 활성화된다', async () => {
    const user = userEvent.setup()
    const handleSubmit = vi.fn<(input: TaskInput) => void>()

    render(<TaskForm onSubmit={handleSubmit} />)

    const titleInput = screen.getByLabelText('과제명')
    const saveButton = screen.getByRole('button', { name: '저장' })

    expect(saveButton).toBeDisabled()

    await user.type(titleInput, 'MIS 과제')

    expect(saveButton).toBeEnabled()
  })

  it('과제명이 빈 값이면 저장 버튼이 비활성화된다', () => {
    const handleSubmit = vi.fn<(input: TaskInput) => void>()

    render(<TaskForm onSubmit={handleSubmit} />)

    const saveButton = screen.getByRole('button', { name: '저장' })

    expect(saveButton).toBeDisabled()
  })

  it('과제명이 공백만 있으면 저장 버튼이 비활성화된다', async () => {
    const user = userEvent.setup()
    const handleSubmit = vi.fn<(input: TaskInput) => void>()

    render(<TaskForm onSubmit={handleSubmit} />)

    const titleInput = screen.getByLabelText('과제명')
    const saveButton = screen.getByRole('button', { name: '저장' })

    await user.type(titleInput, '     ')

    expect(saveButton).toBeDisabled()
  })

  it('과제명이 100자를 초과하면 오류 메시지가 표시된다', async () => {
    const user = userEvent.setup()
    const handleSubmit = vi.fn<(input: TaskInput) => void>()

    render(<TaskForm onSubmit={handleSubmit} />)

    const titleInput = screen.getByLabelText('과제명')
    const longTitle = '가'.repeat(101)

    await user.type(titleInput, longTitle)

    expect(
      screen.getByText('과제명은 100자 이하여야 합니다.')
    ).toBeInTheDocument()
  })

  it('정상 제출 시 trim된 과제명이 onSubmit으로 전달된다', async () => {
    const user = userEvent.setup()
    const handleSubmit = vi.fn<(input: TaskInput) => void>()

    render(<TaskForm onSubmit={handleSubmit} />)

    const titleInput = screen.getByLabelText('과제명')
    const saveButton = screen.getByRole('button', { name: '저장' })

    await user.type(titleInput, '   MIS 과제   ')
    await user.click(saveButton)

    expect(handleSubmit).toHaveBeenCalledTimes(1)
    expect(handleSubmit).toHaveBeenCalledWith({
      title: 'MIS 과제',
      dueDate: null,
    })
  })
})