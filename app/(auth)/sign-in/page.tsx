import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { Suspense } from "react"

import { getCurrentUser } from "@/lib/session"
import SignInForm from "../sign-in-form"

export const metadata: Metadata = {
  title: "Sign in — PizzaHub",
  description:
    "Sign in to PizzaHub to reorder your favourites, track deliveries and unlock member-only offers.",
}

type SignInPageProps = {
  searchParams: Promise<{ callbackUrl?: string | string[] }>
}

function getSafeCallbackUrl(callbackUrl?: string) {
  if (!callbackUrl) return "/"
  if (!callbackUrl.startsWith("/") || callbackUrl.startsWith("//")) return "/"
  return callbackUrl
}

async function SignInFormWithCallback({
  searchParams,
}: {
  searchParams: SignInPageProps["searchParams"]
}) {
  const user = await getCurrentUser()
  const params = await searchParams
  const callbackUrl =
    typeof params.callbackUrl === "string" ? params.callbackUrl : undefined
  const safeCallbackUrl = getSafeCallbackUrl(callbackUrl)

  if (user) {
    redirect("/")
  }

  return <SignInForm callbackUrl={safeCallbackUrl === "/" ? undefined : safeCallbackUrl} />
}

export default function SignInPage({ searchParams }: SignInPageProps) {
  return (
    <Suspense fallback={<SignInForm />}>
      <SignInFormWithCallback searchParams={searchParams} />
    </Suspense>
  )
}
