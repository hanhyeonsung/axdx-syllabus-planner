import type { Task } from './types'

export function calculateCompletionRate(tasks: Task[]): number {
  if (tasks.length === 0) {
    return 0
  }

  const completedCount = tasks.filter((task) => task.status === 'done').length

  return completedCount / tasks.length
}