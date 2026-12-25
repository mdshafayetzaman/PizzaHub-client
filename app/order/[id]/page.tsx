import { Suspense } from 'react'
import { redirect } from 'next/navigation'

type OrderPageProps = {
  params: Promise<{ id: string }>
}

async function LegacyOrderRedirect({
  params,
}: {
  params: OrderPageProps['params']
}) {
  const { id } = await params
  redirect(`/menu/${id}/order`)
  return null
}

export default function LegacyOrderPage({ params }: OrderPageProps) {
  return (
    <Suspense fallback={null}>
      <LegacyOrderRedirect params={params} />
    </Suspense>
  )
}
