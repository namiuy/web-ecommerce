import { useState, useEffect } from 'react';
import { PaymentMethod } from '../../entities/payment-method';
import { getPaymentMethods } from '../../env';
import { post, get } from '../../utils/fetcher';

// Confirma un pago Plexo: la orden ya existe (PENDIENTE); el BFF verifica el estado
// en pay.robotec y la marca pagada. referenceId de Plexo = el GUID de la orden.
// (Legacy: verificación por pull. El flujo nuevo es webhook + polling de estado.)
export const confirmPlexoPayment = (orderGuid: string): Promise<{ success?: boolean; status?: string; error?: string }> =>
  post('/api/payments/confirm', {
    body: JSON.stringify({ order_guid: orderGuid, payment_order_id: orderGuid, provider: 'plexo' }),
  }, true);

// Estado de pago de la orden (lo escribe el webhook de pay). La página /confirm lo pollea
// tras volver del pago. status viene del backend (APPROVED_PAYMENT | PENDING_PAYMENT | ...).
export const getOrderPaymentState = (orderGuid: string): Promise<{ status?: string; order_id?: string }> =>
  get(`/api/orders/${encodeURIComponent(orderGuid)}/payment-state`);

export const usePaymentMethods = (): PaymentMethod[] => {
  const configMethods = getPaymentMethods() || [];
  const enabledIds = configMethods.map(m => m.id);
  const [methods, setMethods] = useState<PaymentMethod[]>(configMethods);

  useEffect(() => {
    if (enabledIds.length === 0) return;
    fetch(`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/api/payments`)
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          const filtered = data.filter((m: any) => enabledIds.includes(m.id));
          if (filtered.length > 0) {
            setMethods(filtered);
          }
        }
      })
      .catch(() => {
        // Fallback to config values
      });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return methods;
};
