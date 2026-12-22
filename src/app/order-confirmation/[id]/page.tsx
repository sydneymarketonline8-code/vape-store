import { createServiceClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { CheckCircle, Package, ArrowRight, MessageCircle } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import { whatsappLink, paymentMethodLabel } from '@/lib/site'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Order Confirmation',
  description: 'Thank you for your Ausvapeking order.',
  robots: { index: false },
}

export default async function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  // Read with the service role, keyed by the unguessable order id in the URL,
  // so guest orders (no user_id / no session) display on the confirmation page.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = createServiceClient() as any

  type OrderRow = {
    id: string; status: string; total: number; email: string
    created_at: string; address: unknown; order_number?: string
    order_items: { id: string; product_name: string; quantity: number; price: number; selected_flavor?: string }[]
  }

  const { data: order } = await db
    .from('orders')
    .select('*, order_items(*)')
    .eq('id', id)
    .single() as { data: OrderRow | null }

  if (!order) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center px-4 text-center">
        <p className="text-gray-500">Order not found.</p>
        <Link href="/" className="mt-4 text-sm text-[#7C3AED] hover:underline">
          Return home
        </Link>
      </div>
    )
  }

  const address = order.address as {
    name?: string; line1?: string; suburb?: string; state?: string; postcode?: string
    paymentMethod?: string
  } | null

  const orderRef = order.order_number ?? id.slice(0, 8).toUpperCase()
  const methodLabel = paymentMethodLabel(address?.paymentMethod)
  const waHref = whatsappLink(
    `Hi Ausvapeking, I'd like to pay for order ${orderRef} (${formatPrice(order.total)}) via ${methodLabel}. Please send me the payment details to lock my order in.`
  )

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-16">

      {/* Success header */}
      <div className="mb-10 text-center">
        <div className="mb-4 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-violet-50 border-2 border-[#7C3AED]">
            <CheckCircle className="h-10 w-10 text-[#7C3AED]" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Order Reserved!</h1>
        <p className="mt-2 text-gray-500">
          One last step — complete payment via {methodLabel} to lock your order in.
        </p>
        <p className="mt-1 text-sm text-gray-400">
          Order: <span className="font-mono text-gray-600">{orderRef}</span>
        </p>
      </div>

      {/* Order card */}
      <div className="space-y-5">

        {/* Payment — WhatsApp follow-up */}
        <div className="rounded-2xl border-2 border-[#7C3AED] bg-violet-50/60 p-6 text-center shadow-sm">
          <h2 className="text-lg font-bold text-gray-900">Complete Your Payment</h2>
          <p className="mx-auto mt-1 max-w-md text-sm text-gray-600">
            You chose <strong>{methodLabel}</strong>. Message us on WhatsApp and we&apos;ll send your
            payment details and confirm your order right away.
          </p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <MessageCircle className="h-5 w-5" />
            Get Payment Details on WhatsApp
          </a>
          <p className="mt-3 text-xs text-gray-400">
            Your order is held as <strong>pending</strong> until payment is confirmed.
          </p>
        </div>

        {/* Items */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-500">
            <Package className="h-4 w-4" /> Items Ordered
          </h2>
          <div className="divide-y divide-gray-100">
            {(order.order_items as {
              id: string; product_name: string; quantity: number
              price: number; selected_flavor?: string
            }[]).map(item => (
              <div key={item.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.product_name}</p>
                  {item.selected_flavor && (
                    <p className="text-xs text-gray-400">{item.selected_flavor}</p>
                  )}
                  <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 border-t border-gray-100 pt-4 flex justify-between font-bold text-gray-900">
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>

        {/* Shipping + status */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {address && (
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-400">
                Shipping To
              </h3>
              <p className="text-sm text-gray-800">{address.name}</p>
              <p className="text-sm text-gray-600">{address.line1}</p>
              <p className="text-sm text-gray-600">
                {address.suburb} {address.state} {address.postcode}
              </p>
            </div>
          )}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-400">
              Order Status
            </h3>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-sm font-semibold text-amber-700 capitalize">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
              {order.status}
            </span>
            <p className="mt-2 text-xs text-gray-400">
              We&apos;ll confirm your order on WhatsApp once payment is received.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/account"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#7C3AED] py-3 text-sm font-semibold text-[#7C3AED] hover:bg-violet-50 transition-colors"
          >
            View All Orders
          </Link>
          <Link
            href="/products"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#7C3AED] py-3 text-sm font-semibold text-white hover:bg-[#6D28D9] transition-colors"
          >
            Continue Shopping <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
