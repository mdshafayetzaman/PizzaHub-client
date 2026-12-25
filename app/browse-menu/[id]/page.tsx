import { Suspense } from 'react'
import { Loader2 } from 'lucide-react'

import MenuItemDetailsClient from '@/components/browse-menu/MenuItemDetailsClient'

type MenuDetailsPageProps = {
  params: Promise<{ id: string }>
}

function MenuDetailsLoading() {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#1A1917]/90 p-8 text-center">
      <Loader2 className="mx-auto size-10 animate-spin text-orange-500" />
      <p className="mt-4 text-sm text-neutral-400">Loading pizza details...</p>
    </div>
  )
}

async function MenuDetailsContent({
  params,
}: {
  params: MenuDetailsPageProps['params']
}) {
  const { id } = await params
  return <MenuItemDetailsClient id={id} />
}

export default function MenuDetailsPage({ params }: MenuDetailsPageProps) {
  return (
    <main className="relative isolate overflow-hidden bg-[#11100F] text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 -top-24 size-[34rem] rounded-full bg-orange-600/15 blur-[140px]" />
        <div className="absolute -left-40 top-1/3 size-[30rem] rounded-full bg-orange-500/10 blur-[130px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 py-14 sm:py-16 lg:px-8 lg:py-20">
        <Suspense fallback={<MenuDetailsLoading />}>
          <MenuDetailsContent params={params} />
        </Suspense>
      </div>
    </main>
  )
}
