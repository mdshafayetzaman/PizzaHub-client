import { headers } from 'next/headers'

import { auth } from './auth'
import { normalizeRole, type DashboardUser } from './roles'

export type { DashboardRole, DashboardUser } from './roles'
export { ROLE_HOME, ROLE_META, normalizeRole } from './roles'

function hasNextDigest(error: unknown): error is { digest: string } {
  return (
    typeof error === 'object' &&
    error !== null &&
    'digest' in error &&
    typeof (error as { digest?: unknown }).digest === 'string'
  )
}

export async function getCurrentUser(): Promise<DashboardUser | null> {
  try {
    // Request-time API: session/cookie reads must not be prerendered.
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    const user = session?.user

    if (!user) return null

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image ?? null,
      role: normalizeRole((user as { role?: unknown }).role),
    }
  } catch (error) {
    // Preserve Next.js control-flow/prerender digests (redirect/notFound/abort).
    if (hasNextDigest(error)) throw error

    console.error('[session] Failed to resolve current user', error)
    return null
  }
}
