import { z } from 'zod'

export const profileSchema = z.object({
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters.')
    .max(50)
    .regex(/^[a-zA-Z0-9._-]+$/, 'Username may only contain letters, numbers, dots, hyphens and underscores.'),
  email: z.string().email('Email must be a valid address.').max(256),
  fullName: z.string().min(1, 'Full name is required.').max(200),
  password: z
    .string()
    .min(4, 'Password must be at least 4 characters.')
    .optional()
    .or(z.literal('')),
})

export type ProfileFormValues = z.infer<typeof profileSchema>
