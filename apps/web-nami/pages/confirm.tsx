import { NextPage } from 'next';
import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import { Box, Text, Button, Flex } from 'ui';
import { Spinner } from '@chakra-ui/react';
import { CheckCircleIcon } from '@chakra-ui/icons';
import { getOrderPaymentState } from 'shared';
import { NavBar } from '../components';

// Regreso del checkout de Plexo (via pay.robotec). La orden ya existe PENDIENTE;
// acá confirmamos contra el backend (que verifica el pago en pay.robotec) y mostramos
// el resultado desde NUESTRO estado, no de query params de Plexo.
type Status = 'loading' | 'ok' | 'pending' | 'error';

const ConfirmPage: NextPage = () => {
  const router = useRouter();
  const [status, setStatus] = useState<Status>('loading');
  const [msg, setMsg] = useState('');
  const started = useRef(false);

  useEffect(() => {
    if (!router.isReady || started.current) return;
    const order = router.query.order as string | undefined;
    if (!order) {
      setStatus('error');
      setMsg('Falta la referencia de la orden.');
      return;
    }
    started.current = true;

    // El resultado real lo escribe el webhook de pay en el backend; puede llegar DESPUÉS
    // que el navegador vuelve. Por eso polleamos el estado de la orden (no consultamos a
    // Plexo acá). ~30s de ventana; el webhook suele resolver en 1-2s.
    const MAX = 12;
    const poll = async (n: number) => {
      try {
        const r = await getOrderPaymentState(order);
        if (r?.status === 'APPROVED_PAYMENT') { setStatus('ok'); return; }
        if (r?.status === 'CANCELED') { setStatus('error'); setMsg('El pago fue cancelado.'); return; }
        if (n >= MAX) {
          setStatus('pending');
          setMsg('Estamos confirmando tu pago. Si ya pagaste, puede demorar unos segundos.');
          return;
        }
        setTimeout(() => poll(n + 1), 2500);
      } catch (e: any) {
        if (n >= MAX) { setStatus('error'); setMsg(e?.message || 'No se pudo verificar el pago.'); return; }
        setTimeout(() => poll(n + 1), 2500);
      }
    };
    poll(0);
  }, [router.isReady, router.query.order]);

  return (
    <Flex direction="column" minH="100vh">
      <NavBar />
      <Flex flex="1" align="center" justify="center" p="2rem" bg="blackAlpha.100">
        <Box bg="white" boxShadow="base" borderRadius="1rem" p="2.5rem" maxW="28rem" w="100%" textAlign="center">
          {status === 'loading' && (
            <>
              <Spinner />
              <Text mt="1rem">Confirmando tu pago…</Text>
            </>
          )}
          {status === 'ok' && (
            <Flex direction="column" align="center">
              <CheckCircleIcon color="green.500" w="3.25rem" h="3.25rem" />
              <Text fontSize="1.25rem" fontWeight="medium" mt="1rem" textAlign="center">
                ¡Pago confirmado!
              </Text>
              <Text mt="0.25rem" textAlign="center" color="blackAlpha.700">
                En breve recibirás un correo con los detalles de tu compra.
              </Text>
              <Flex direction={{ base: 'column', md: 'row' }} gap="0.5rem" mt="1.5rem">
                <Button colorScheme="primary" onClick={() => router.push('/')}>
                  VOLVER AL INICIO
                </Button>
                <Button colorScheme="primary" onClick={() => router.push('/mis-compras')}>
                  VER MIS COMPRAS
                </Button>
              </Flex>
            </Flex>
          )}
          {status === 'pending' && (
            <>
              <Text fontSize="1.25rem" fontWeight="bold">
                Estamos confirmando tu pago…
              </Text>
              <Text mt="0.5rem" color="blackAlpha.700">
                {msg}
              </Text>
              <Button mt="1.5rem" variant="outline" onClick={() => router.reload()}>
                Reintentar
              </Button>
            </>
          )}
          {status === 'error' && (
            <>
              <Text fontSize="1.25rem" fontWeight="bold" color="red.600">
                No se pudo confirmar
              </Text>
              <Text mt="0.5rem" color="blackAlpha.700">
                {msg}
              </Text>
              <Button mt="1.5rem" colorScheme="primary" onClick={() => router.push('/')}>
                Volver a la tienda
              </Button>
            </>
          )}
        </Box>
      </Flex>
    </Flex>
  );
};

export default ConfirmPage;
