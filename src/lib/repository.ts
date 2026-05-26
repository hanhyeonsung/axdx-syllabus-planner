import type { Task, TaskInput } from './types'

export type TaskRepository = {
  add: (input: TaskInput) => Task
  findAll: () => Task[]
  findById: (id: string) => Task | undefined
  markDone: (id: string) => void
}

export function createTaskRepository(): TaskRepository {
  let tasks: Task[] = []
  let nextId = 1

  return {
    add(input: TaskInput): Task {
      const task: Task = {
        id: `task-${nextId}`,
        title: input.title.trim(),
        dueDate: input.dueDate,
        status: 'todo',
        createdAt: new Date().toISOString(),
        completedAt: null,
      }

      nextId += 1
      tasks = [...tasks, task]

      return task
    },

    findAll(): Task[] {
      return [...tasks]
    },

    findById(id: string): Task | undefined {
      return tasks.find((task) => task.id === id)
    },

    markDone(id: string): void {
      const exists = tasks.some((task) => task.id === id)

      if (!exists) {
        throw new Error('과제를 찾을 수 없습니다')
      }

      tasks = tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              status: 'done',
              completedAt: new Date().toISOString(),
            }
          : task
      )
    },
  }
}