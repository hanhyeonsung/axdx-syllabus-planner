import { useEffect, useState } from 'react'
import './App.css'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import { calculateCompletionRate } from './lib/kpi'
import type { Task, TaskInput, TaskStatus } from './lib/types'

const TASK_STORAGE_KEY = 'ai-syllabus-planner:tasks'

function isTaskStatus(value: unknown): value is TaskStatus {
  return value === 'todo' || value === 'done'
}

function isNullableString(value: unknown): value is string | null {
  return typeof value === 'string' || value === null
}

function isTask(value: unknown): value is Task {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const record = value as Record<string, unknown>

  return (
    typeof record.id === 'string' &&
    typeof record.title === 'string' &&
    isNullableString(record.dueDate) &&
    isTaskStatus(record.status) &&
    typeof record.createdAt === 'string' &&
    isNullableString(record.completedAt)
  )
}

function loadTasksFromStorage(): Task[] {
  const rawTasks = localStorage.getItem(TASK_STORAGE_KEY)

  if (rawTasks === null) {
    return []
  }

  try {
    const parsed: unknown = JSON.parse(rawTasks)

    if (!Array.isArray(parsed)) {
      return []
    }

    return parsed.filter(isTask)
  } catch {
    return []
  }
}

function createTask(input: TaskInput): Task {
  return {
    id: crypto.randomUUID(),
    title: input.title.trim(),
    dueDate: input.dueDate,
    status: 'todo',
    createdAt: new Date().toISOString(),
    completedAt: null,
  }
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasksFromStorage())

  useEffect(() => {
    localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const completionRate = calculateCompletionRate(tasks)
  const completionRatePercent = Math.round(completionRate * 100)
  const completedTaskCount = tasks.filter((task) => task.status === 'done').length

  const handleAddTask = (input: TaskInput) => {
    setTasks((previousTasks) => [...previousTasks, createTask(input)])
  }

  return (
    <main className="app">
      <header className="app-header">
        <h1 className="app-title">AI Syllabus Planner</h1>
        <p className="app-description">
          흩어진 강의계획서와 공지 일정을 실행 가능한 과제 목록으로 정리합니다.
        </p>
      </header>

      <section className="card">
        <h2 className="card-title">과제 입력</h2>
        <TaskForm onSubmit={handleAddTask} />
      </section>

      <section className="card">
        <h2 className="card-title">완료율</h2>
        <p className="completion-rate">{completionRatePercent}%</p>
        <p className="muted">
          전체 {tasks.length}개 중 {completedTaskCount}개 완료
        </p>
      </section>

      <section className="card">
        <h2 className="card-title">과제 목록</h2>
        <TaskList tasks={tasks} />
      </section>
    </main>
  )
}