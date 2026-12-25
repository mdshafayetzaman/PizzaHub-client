'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { AlertCircle, ChevronRight, Loader2, RefreshCw } from 'lucide-react'

import MenuItemDetails from '@/components/browse-menu/menu-item-details'
import { getMenuItemById, getMenuImage, getMenuName } from '@/lib/api/menu'
import { getMenuItem, type MenuItem } from '@/lib/data'

type MenuItemDetailsClientProps = {
  id: string
}

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&h=700&fit=crop'

function toMenuItem(
  record: Awaited<ReturnType<typeof getMenuItemById>>,
  id: string,
): MenuItem | null {
  if (!record || typeof record !== 'object') return null

  const name = getMenuName(record)
  const image = getMenuImage(record)
  const price = Number(record.price)
  if (!name || !Number.isFinite(price)) return null

  const resolvedId = String(record._id || record.id || id)
  const hasRealId = /^[a-fA-F0-9]{24}$/.test(String(record._id || record.id || ''))
  const status = String(record.status || record.approvalStatus || 'active').toLowerCase()

  return {
    id: resolvedId,
    name,
    description: record.description || 'Delicious pizza made fresh to order.',
    price,
    category: (record.category as MenuItem['category']) || 'Classic',
    image: image || FALLBACK_IMAGE,
    rating: 4.5,
    reviews: 0,
    toppings: [],
    calories: 0,
    prepTime: record.preparationTime || '15-20 min',
    isAvailable: status !== 'inactive' && status !== 'unavailable' && status !== 'rejected',
    isDemo: Boolean((record as { isDemo?: unknown }).isDemo) && !hasRealId,
  }
}

export default function MenuItemDetailsClient({ id }: MenuItemDetailsClientProps) {
  const [item, setItem] = useState<MenuItem | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notFoundItem, setNotFoundItem] = useState(false)

  const loadItem = useCallback(async () => {
    // Local catalog fallback for static/demo IDs.
    const local = getMenuItem(id) ?? null

    try {
      const record = await getMenuItemById(id)
      const mapped = toMenuItem(record, id)
      if (mapped) {
        setItem(mapped)
        setError('')
        setNotFoundItem(false)
        return
      }
    } catch {
      // Fall back to local catalog data below.
    }

    if (local) {
      setItem(local)
      setError('')
      setNotFoundItem(false)
      return
    }

    setItem(null)
    setNotFoundItem(true)
  }, [id])

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        setLoading(true)
        setError('')
        setNotFoundItem(false)
        await loadItem()
      } catch {
        if (active) setError('Failed to load this menu item.')
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => {
      active = false
    }
  }, [loadItem])

  const handleRetry = async () => {
    setLoading(true)
    setError('')
    setNotFoundItem(false)
    await loadItem()
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="rounded-3xl border border-white/10 bg-[#1A1917]/90 p-8 text-center">
        <Loader2 className="mx-auto size-10 animate-spin text-orange-500" />
        <p className="mt-4 text-sm text-neutral-400">Loading pizza details...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-red-500/20 bg-red-500/10 p-8 text-center">
        <AlertCircle className="mx-auto size-10 text-red-400" />
        <h2 className="mt-4 text-lg font-bold text-white">Unable to load pizza</h2>
        <p className="mt-2 text-sm text-red-200/80">{error}</p>
        <button
          type="button"
          onClick={() => void handleRetry()}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-400"
        >
          <RefreshCw className="size-4" />
          Retry
        </button>
      </div>
    )
  }

  if (notFoundItem || !item) {
    return (
      <div className="rounded-3xl border border-white/10 bg-[#1A1917]/90 p-8 text-center">
        <AlertCircle className="mx-auto size-10 text-orange-400" />
        <h2 className="mt-4 text-lg font-bold text-white">Pizza not found</h2>
        <p className="mt-2 text-sm text-neutral-400">
          This menu item may have been removed or the link is invalid.
        </p>
        <Link
          href="/browse-menu"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-400"
        >
          Back to Menu
        </Link>
      </div>
    )
  }

  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex flex-wrap items-center gap-2 text-sm font-medium">
          <li>
            <Link
              href="/browse-menu"
              className="text-neutral-400 transition hover:text-orange-500"
            >
              Browse Menu
            </Link>
          </li>
          <li>
            <ChevronRight aria-hidden className="size-4 text-neutral-600" />
          </li>
          <li className="max-w-[16rem] truncate text-white sm:max-w-none">
            {item.name}
          </li>
        </ol>
      </nav>

      <div className="mb-10">
        <p className="text-[11px] font-bold tracking-[0.22em] text-orange-400 uppercase">
          Pizza details
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-[-0.04em] sm:text-5xl lg:text-6xl">
          Crafted for <span className="text-orange-500">your cravings.</span>
        </h1>
      </div>

      <MenuItemDetails item={item} />
    </>
  )
}
