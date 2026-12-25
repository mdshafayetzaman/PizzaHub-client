import { Suspense } from 'react'
import { redirect } from 'next/navigation'

import { ROLE_HOME } from '@/lib/roles'
import { getCurrentUser } from '@/lib/session'

async function DashboardRedirect() {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/sign-in?callbackUrl=%2Fdashboard')
  }

  redirect(ROLE_HOME[user.role])
  return null
}

export default function DashboardIndexPage() {
  return (
    <Suspense fallback={null}>
      <DashboardRedirect />
    </Suspense>
  )
}
