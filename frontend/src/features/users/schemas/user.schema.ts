import { z } from 'zod'

const usernamePattern = /^[a-zA-Z0-9._-]+$/

export const userFormSchema = z.object({
  username: z
    .string()
    .min(1, 'Username is required')
    .min(3, 'Username must be at least 3 characters')
    .max(50)
    .regex(usernamePattern, 'Username may only contain letters, numbers, dots, hyphens and underscores'),
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
  fullName: z.string().min(1, 'Full name is required').max(200),
  password: z.string().min(4, 'Password must be at least 4 characters').optional().or(z.literal('')),
  role: z.enum(['Admin', 'User']),
  isActive: z.boolean(),
})

export type UserFormValues = z.infer<typeof userFormSchema>

export const createUserSchema = userFormSchema.extend({
  password: z.string().min(4, 'Password must be at least 4 characters'),
})

export type CreateUserFormValues = z.infer<typeof createUserSchema>
