import type { Metadata } from 'next'

import ForgotPasswordForm from './forgot-password-form'

export const metadata: Metadata = {
  title: 'Forgot password — PizzaHub',
  description: 'Reset your PizzaHub account password.',
}

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />
}
