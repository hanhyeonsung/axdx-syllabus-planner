import type { Task } from '../lib/types'

type TaskListProps = {
  tasks: Task[]
}

export default function TaskList({ tasks }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <p className="rounded-md border border-dashed p-4 text-sm text-gray-500">
        아직 등록된 일정이 없습니다
      </p>
    )
  }

  return (
    <section aria-label="과제 목록">
      <ul className="space-y-3">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex items-center justify-between rounded-md border p-3"
          >
            <div>
              <p className="font-medium">{task.title}</p>

              {task.dueDate !== null && (
                <p className="text-sm text-gray-500">마감일: {task.dueDate}</p>
              )}
            </div>

            <span
              className="rounded-full border px-2 py-1 text-xs font-medium"
              aria-label={`상태: ${task.status === 'done' ? '완료' : '미완료'}`}
            >
              {task.status === 'done' ? '완료' : '미완료'}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}