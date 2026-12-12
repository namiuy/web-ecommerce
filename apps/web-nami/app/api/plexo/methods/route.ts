/**
 * GET /api/plexo/methods — proxy a pay.robotec para traer los medios de pago
 * habilitados en Plexo (con sus logos). Server-to-server: evita CORS desde el
 * browser hacia pay.robotec. El filtro a tarjetas (type=card) lo hace el cliente.
 */
export async function GET() {
  const base = process.env.NEXT_PUBLIC_PAYMENTS_URL || ''
  if (!base) return Response.json([], { status: 200 })
  try {
    const res = await fetch(`${base}/api/payment/methods?provider=plexo`, { cache: 'no-store' })
    if (!res.ok) return Response.json([], { status: 200 })
    const data = await res.json()
    return Response.json(Array.isArray(data) ? data : [])
  } catch {
    return Response.json([], { status: 200 })
  }
}
