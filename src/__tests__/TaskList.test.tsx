import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import TaskList from '../components/TaskList'
import type { Task } from '../lib/types'

const baseTask: Task = {
  id: 'task-1',
  title: 'MIS 과제',
  dueDate: null,
  status: 'todo',
  createdAt: '2026-05-26T00:00:00.000Z',
  completedAt: null,
}

describe('TaskList', () => {
  it('과제 목록을 보여준다', () => {
    const tasks: Task[] = [
      {
        ...baseTask,
        id: 'task-1',
        title: 'MIS 과제',
      },
      {
        ...baseTask,
        id: 'task-2',
        title: 'AI 리포트',
      },
    ]

    render(<TaskList tasks={tasks} />)

    expect(screen.getByText('MIS 과제')).toBeInTheDocument()
    expect(screen.getByText('AI 리포트')).toBeInTheDocument()
  })

  it('과제가 없으면 안내 문구를 보여준다', () => {
    render(<TaskList tasks={[]} />)

    expect(
      screen.getByText('아직 등록된 일정이 없습니다')
    ).toBeInTheDocument()
  })

  it('완료 과제는 완료 배지를 보여준다', () => {
    const tasks: Task[] = [
      {
        ...baseTask,
        id: 'task-1',
        title: '완료된 과제',
        status: 'done',
        completedAt: '2026-05-26T01:00:00.000Z',
      },
    ]

    render(<TaskList tasks={tasks} />)

    expect(screen.getByText('완료된 과제')).toBeInTheDocument()
    expect(screen.getByText('완료')).toBeInTheDocument()
  })

  it('todo 과제는 미완료 상태를 보여준다', () => {
    const tasks: Task[] = [
      {
        ...baseTask,
        id: 'task-1',
        title: '미완료 과제',
        status: 'todo',
      },
    ]

    render(<TaskList tasks={tasks} />)

    expect(screen.getByText('미완료 과제')).toBeInTheDocument()
    expect(screen.getByText('미완료')).toBeInTheDocument()
  })
})