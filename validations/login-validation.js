import * as Yup from 'yup';

// Combined login schema
export const loginSchema = Yup.object({
  email: Yup.string()
    .required('Email is required')
    .email('Invalid email format')
    .trim()
    .transform((value) => value.toLowerCase()),

  password: Yup.string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters'),

  remember_me: Yup.boolean().default(false),
});
