/**
 * GET /api/orders/[guid]/payment-state — proxy al backend (api-ecommerce) que devuelve
 * el estado de pago de la orden. Lo usa la página /confirm para pollear tras volver del
 * pago (el resultado real lo escribe el webhook de pay, puede llegar después del redirect).
 */
import { errorResponse } from '../../../../../lib/errors'
import { apiFetch } from '../../../../../lib/api-client'

export async function GET(_request: Request, { params }: { params: Promise<{ guid: string }> }) {
  try {
    const { guid } = await params
    const res = await apiFetch(`/orders/${encodeURIComponent(guid)}/payment-state`, { method: 'GET' })
    return Response.json(res)
  } catch (error) {
    return errorResponse(error)
  }
}
