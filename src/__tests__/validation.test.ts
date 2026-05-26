import { describe, expect, it } from 'vitest'
import { validateTaskInput } from '../lib/validation'
import type { TaskInput } from '../lib/types'

describe('validateTaskInput', () => {
  it('정상 과제명은 valid true를 반환한다', () => {
    const input: TaskInput = {
      title: 'MIS 과제',
      dueDate: '2026-05-26',
    }

    const result = validateTaskInput(input)

    expect(result).toEqual({
      valid: true,
      errors: [],
    })
  })

  it('빈 과제명은 valid false를 반환한다', () => {
    const input: TaskInput = {
      title: '',
      dueDate: null,
    }

    const result = validateTaskInput(input)

    expect(result).toEqual({
      valid: false,
      errors: ['과제명은 필수입니다.'],
    })
  })

  it('공백만 있는 과제명은 valid false를 반환한다', () => {
    const input: TaskInput = {
      title: '     ',
      dueDate: null,
    }

    const result = validateTaskInput(input)

    expect(result).toEqual({
      valid: false,
      errors: ['과제명은 필수입니다.'],
    })
  })

  it('100자 초과 과제명은 valid false를 반환한다', () => {
    const input: TaskInput = {
      title: '가'.repeat(101),
      dueDate: null,
    }

    const result = validateTaskInput(input)

    expect(result).toEqual({
      valid: false,
      errors: ['과제명은 100자 이하여야 합니다.'],
    })
  })

  it('잘못된 날짜 형식은 valid false를 반환한다', () => {
    const input: TaskInput = {
      title: 'MIS 과제',
      dueDate: '2026/05/26',
    }

    const result = validateTaskInput(input)

    expect(result).toEqual({
      valid: false,
      errors: ['마감일 형식이 올바르지 않습니다.'],
    })
  })

  it('반환 형식은 valid와 errors를 포함한다', () => {
    const input: TaskInput = {
      title: 'MIS 과제',
      dueDate: null,
    }

    const result = validateTaskInput(input)

    expect(result).toHaveProperty('valid')
    expect(result).toHaveProperty('errors')
    expect(typeof result.valid).toBe('boolean')
    expect(Array.isArray(result.errors)).toBe(true)
  })
})