import { describe, expect, it } from 'vitest'
import { createTaskRepository } from '../lib/repository'

describe('taskRepository', () => {
  it('과제를 추가하면 목록에서 조회된다', () => {
    const repository = createTaskRepository()

    const task = repository.add({
      title: 'MIS 과제',
      dueDate: '2026-05-10',
    })

    expect(repository.findAll()).toContainEqual(task)
  })

  it('추가된 과제의 제목은 trim 처리된다', () => {
    const repository = createTaskRepository()

    const task = repository.add({
      title: '  MIS 과제  ',
      dueDate: null,
    })

    expect(task.title).toBe('MIS 과제')
  })

  it('완료 처리하면 status가 done으로 바뀐다', () => {
    const repository = createTaskRepository()

    const task = repository.add({
      title: 'MIS 과제',
      dueDate: null,
    })

    repository.markDone(task.id)

    expect(repository.findById(task.id)?.status).toBe('done')
  })

  it('완료 처리하면 completedAt이 설정된다', () => {
    const repository = createTaskRepository()

    const task = repository.add({
      title: 'MIS 과제',
      dueDate: null,
    })

    repository.markDone(task.id)

    const completedTask = repository.findById(task.id)

    expect(completedTask?.completedAt).not.toBeNull()
    expect(Number.isNaN(Date.parse(completedTask?.completedAt ?? ''))).toBe(false)
  })

  it('없는 ID를 완료 처리하면 에러를 반환한다', () => {
    const repository = createTaskRepository()

    expect(() => repository.markDone('missing-id')).toThrow(
      '과제를 찾을 수 없습니다'
    )
  })
})