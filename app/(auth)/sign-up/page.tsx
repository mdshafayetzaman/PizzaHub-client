import type { Metadata } from "next"
import { Suspense } from "react"

import SignUpForm from "../sign-up-form"

export const metadata: Metadata = {
  title: "Create an account — PizzaHub",
  description:
    "Create your PizzaHub account for faster checkout, saved favourites and exclusive offers.",
}

type SignUpPageProps = {
  searchParams: Promise<{ callbackUrl?: string | string[] }>
}

function getSafeCallbackUrl(callbackUrl?: string) {
  if (!callbackUrl) return "/"
  if (!callbackUrl.startsWith("/") || callbackUrl.startsWith("//")) return "/"
  return callbackUrl
}

async function SignUpFormWithCallback({
  searchParams,
}: {
  searchParams: SignUpPageProps["searchParams"]
}) {
  const params = await searchParams
  const callbackUrl =
    typeof params.callbackUrl === "string" ? params.callbackUrl : undefined
  const safeCallbackUrl = getSafeCallbackUrl(callbackUrl)

  return <SignUpForm callbackUrl={safeCallbackUrl === "/" ? undefined : safeCallbackUrl} />
}

export default function SignUpPage({ searchParams }: SignUpPageProps) {
  return (
    <Suspense fallback={<SignUpForm />}>
      <SignUpFormWithCallback searchParams={searchParams} />
    </Suspense>
  )
}
