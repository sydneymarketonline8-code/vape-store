// This sits in the (listing) route group ON PURPOSE. A loading.tsx wraps its
// whole segment in a Suspense boundary, and a streamed response commits HTTP 200
// with the fallback before the page resolves — so a later notFound() can no
// longer change the status. At src/app/products/ it also covered
// /products/[slug], which turned every unknown product URL into a soft 404
// (200 + a "Product Not Found" body). The group scopes it to /products alone.
// Do not move it back up a level.

import { ProductCardSkeleton } from '@/components/shop/product-card-skeleton'

export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 h-7 w-48 animate-pulse rounded bg-gray-200" />
      <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </div>
  )
}
