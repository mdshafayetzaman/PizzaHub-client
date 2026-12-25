'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Mail } from 'lucide-react'
import { toast } from '@/lib/toast'

import { authClient } from '@/lib/auth-client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function ForgotPasswordForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setIsLoading(true)
    setErrorMessage('')
    setSuccessMessage('')

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') || '').trim()

    try {
      const { data, error } = await authClient.requestPasswordReset({
        email,
        redirectTo: '/reset-password',
      })

      if (error) {
        const message = error.message || 'Could not send reset link. Please try again.'
        setErrorMessage(message)
        toast.error(message)
        return
      }

      const message =
        (data as { message?: string } | null)?.message ||
        'If this email exists in our system, check your email for the reset link.'
      setSuccessMessage(message)
      toast.success('Password reset link request submitted.')
      ;(event.currentTarget as HTMLFormElement).reset()
    } catch {
      const message = 'Something went wrong. Please try again.'
      setErrorMessage(message)
      toast.error(message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div>
      <div className="mt-2">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-orange-400">
          Password recovery
        </p>
        <h1 className="mt-3 text-3xl font-black tracking-[-0.03em] sm:text-4xl">
          Forgot your password?
        </h1>
        <p className="mt-3 text-sm leading-6 text-neutral-400">
          Enter the email address for your account and we&apos;ll send you a
          password reset link.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div className="space-y-2">
          <Label htmlFor="forgot-password-email" className="text-neutral-300">
            Email address
          </Label>

          <div className="relative">
            <Mail
              aria-hidden
              className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-neutral-500"
            />
            <Input
              id="forgot-password-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              className="h-12 rounded-xl border-white/10 bg-white/[0.04] pl-11 text-white placeholder:text-neutral-600 focus-visible:border-orange-500/60 focus-visible:ring-orange-500/20"
            />
          </div>
        </div>

        {errorMessage ? (
          <p className="text-sm text-red-400" role="alert">
            {errorMessage}
          </p>
        ) : null}

        {successMessage ? (
          <p
            className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
            role="status"
          >
            {successMessage}
          </p>
        ) : null}

        <Button
          type="submit"
          disabled={isLoading}
          className="group h-12 w-full rounded-xl bg-orange-500 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-400 hover:shadow-orange-500/40"
        >
          {isLoading ? 'Sending reset link...' : 'Send Reset Link'}
          {!isLoading ? (
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden
            />
          ) : null}
        </Button>
      </form>

      <Link
        href="/sign-in"
        className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-neutral-400 transition hover:text-orange-300"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to Sign In
      </Link>
    </div>
  )
}
