export type TaskStatus = 'todo' | 'done'

export type TaskId = string
export type UserId = string
export type ISODateString = string
export type DateString = string

export interface Task {
  id: TaskId
  title: string
  dueDate: DateString | null
  status: TaskStatus
  createdAt: ISODateString
  completedAt: ISODateString | null
}

export interface TaskInput {
  title: string
  dueDate: DateString | null
}

export interface User {
  id: UserId
  email: string
  createdAt: ISODateString
}

export type EventName =
  | 'task_created'
  | 'task_completed'
  | 'task_completion_failed'

export interface AppEvent {
  eventName: EventName
  userId: UserId
  properties: {
    taskId?: TaskId
    reason?: string
  }
  timestamp: ISODateString
}