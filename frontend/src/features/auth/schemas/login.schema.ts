import { z } from 'zod'

const usernamePattern = /^[a-zA-Z0-9._-]+$/

function isValidLogin(value: string): boolean {
  const trimmed = value.trim()
  if (trimmed.includes('@')) {
    return z.string().email().safeParse(trimmed).success
  }
  return usernamePattern.test(trimmed) && trimmed.length >= 3
}

export const loginSchema = z.object({
  login: z
    .string()
    .trim()
    .min(1, 'Email or username is required')
    .refine(isValidLogin, { message: 'Enter a valid email or username' }),
  password: z.string().min(1, 'Password is required'),
})

export type LoginFormValues = z.infer<typeof loginSchema>

export function toLoginPayload(values: LoginFormValues) {
  return {
    login: values.login.trim(),
    password: values.password,
  }
}
