import { z } from 'zod'
export const nameSchema = z.string().trim().min(2,'Name must be at least 2 characters').max(60,'Maximum 60 characters').regex(/^[\p{L}][\p{L} .'-]*$/u, 'Enter a valid name')
export const emailSchema = z.email('Enter a valid email address').max(120)
export const mobileSchema = z.string().trim().regex(/^(?:\+91[- ]?)?[6-9]\d{9}$/, 'Enter a valid Indian mobile number')
export const messageSchema = z.string().trim().min(10,'Write at least 10 characters').max(1000,'Maximum 1000 characters')
export const passwordSchema = z.string().min(8,'Password must contain at least 8 characters').max(72).regex(/[A-Z]/,'Add one uppercase letter').regex(/[a-z]/,'Add one lowercase letter').regex(/\d/,'Add one number')
export const contactSchema = z.object({name:nameSchema,email:emailSchema,mobile:mobileSchema,message:messageSchema})
export const loginSchema = z.object({email:emailSchema,password:z.string().min(1,'Password is required')})
export const registerSchema = z.object({name:nameSchema,email:emailSchema,mobile:mobileSchema,password:passwordSchema})
export const otpSchema = z.object({otp:z.string().regex(/^\d{6}$/,'Enter a 6-digit OTP')})
export function validateField(schema: z.ZodType<string>, value: string) { const result=schema.safeParse(value);return result.success ? undefined : result.error.issues[0]?.message }
