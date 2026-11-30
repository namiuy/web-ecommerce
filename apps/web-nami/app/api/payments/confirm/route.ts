/**
 * POST /api/payments/confirm — proxy al backend (api-ecommerce) que verifica el
 * pago en pay.robotec y marca la orden pagada. Reenvía el token Firebase.
 * Body: { order_guid, payment_order_id, provider }
 */
import { requireToken } from '../../../../lib/auth'
import { errorResponse } from '../../../../lib/errors'
import { apiFetch } from '../../../../lib/api-client'

export async function POST(request: Request) {
  try {
    const token = requireToken(request)
    const body = await request.json()
    const res = await apiFetch('/payments/confirm', { method: 'POST', body, token })
    return Response.json(res)
  } catch (error) {
    return errorResponse(error)
  }
}
