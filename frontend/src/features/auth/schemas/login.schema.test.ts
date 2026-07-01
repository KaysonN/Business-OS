import { describe, expect, it } from 'vitest'
import { loginSchema } from '@/features/auth/schemas/login.schema'

describe('loginSchema', () => {
  it('accepts valid email credentials', () => {
    const result = loginSchema.safeParse({
      login: 'admin@businessos.com',
      password: 'admin',
    })

    expect(result.success).toBe(true)
  })

  it('accepts valid username credentials', () => {
    const result = loginSchema.safeParse({
      login: 'admin',
      password: 'admin',
    })

    expect(result.success).toBe(true)
  })

  it('rejects empty login', () => {
    const result = loginSchema.safeParse({
      login: '',
      password: 'admin',
    })

    expect(result.success).toBe(false)
  })

  it('rejects invalid email format', () => {
    const result = loginSchema.safeParse({
      login: 'not-an-email@',
      password: 'admin',
    })

    expect(result.success).toBe(false)
  })

  it('rejects invalid username format', () => {
    const result = loginSchema.safeParse({
      login: 'ab',
      password: 'admin',
    })

    expect(result.success).toBe(false)
  })

  it('rejects empty password', () => {
    const result = loginSchema.safeParse({
      login: 'admin@businessos.com',
      password: '',
    })

    expect(result.success).toBe(false)
  })
})
