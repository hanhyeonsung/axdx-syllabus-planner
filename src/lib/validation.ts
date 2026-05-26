import type { TaskInput } from './types'

export type ValidationResult = {
  valid: boolean
  errors: string[]
}

const MAX_TITLE_LENGTH = 100
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export function validateTaskInput(input: TaskInput): ValidationResult {
  const errors: string[] = []

  if (input.title.trim().length === 0) {
    errors.push('과제명은 필수입니다.')
  }

  if (input.title.length > MAX_TITLE_LENGTH) {
    errors.push('과제명은 100자 이하여야 합니다.')
  }

  if (input.dueDate !== null && !isValidDateString(input.dueDate)) {
    errors.push('마감일 형식이 올바르지 않습니다.')
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

function isValidDateString(value: string): boolean {
  if (!DATE_PATTERN.test(value)) {
    return false
  }

  const [yearText, monthText, dayText] = value.split('-')

  const year = Number(yearText)
  const month = Number(monthText)
  const day = Number(dayText)

  const date = new Date(Date.UTC(year, month - 1, day))

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  )
}