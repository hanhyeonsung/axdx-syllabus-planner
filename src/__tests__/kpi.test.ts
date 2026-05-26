import { describe, expect, it } from 'vitest'
import { calculateCompletionRate } from '../lib/kpi'
import type { Task, TaskStatus } from '../lib/types'

function createTask(id: string, status: TaskStatus): Task {
  return {
    id,
    title: `과제 ${id}`,
    dueDate: null,
    status,
    createdAt: '2026-05-26T00:00:00.000Z',
    completedAt:
      status === 'done' ? '2026-05-26T01:00:00.000Z' : null,
  }
}

describe('calculateCompletionRate', () => {
  it('완료 과제 비율을 계산한다', () => {
    const tasks: Task[] = [
      createTask('task-1', 'done'),
      createTask('task-2', 'todo'),
    ]

    const result = calculateCompletionRate(tasks)

    expect(result).toBe(0.5)
  })

  it('과제가 없으면 0을 반환한다', () => {
    const result = calculateCompletionRate([])

    expect(result).toBe(0)
  })

  it('모든 과제가 완료되면 1을 반환한다', () => {
    const tasks: Task[] = [
      createTask('task-1', 'done'),
      createTask('task-2', 'done'),
    ]

    const result = calculateCompletionRate(tasks)

    expect(result).toBe(1)
  })

  it('일부만 완료되면 해당 비율을 반환한다', () => {
    const tasks: Task[] = [
      createTask('task-1', 'done'),
      createTask('task-2', 'done'),
      createTask('task-3', 'todo'),
    ]

    const result = calculateCompletionRate(tasks)

    expect(result).toBeCloseTo(2 / 3)
  })
})