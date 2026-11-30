import { Text, Flex, Image } from 'ui';
import { RadioGroup, Radio } from '@chakra-ui/react';
import { usePaymentMethods, useCurrentUser } from 'shared';
import getConfig from 'next/config';
import { PlexoBrands } from './PlexoBrands';

type PaymentMethodProps = {
  paymentMethod: string;
  handlePaymentChange: (value: string) => void;
};

const BP = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const PaymentMethod = ({ paymentMethod, handlePaymentChange }: PaymentMethodProps) => {
  const allMethods = usePaymentMethods();
  const { user } = useCurrentUser();
  const { publicRuntimeConfig } = getConfig() || {};
  const allowedEmail = (publicRuntimeConfig?.plexoAllowedEmail || '').toLowerCase();

  // Gate de pruebas: PLEXO solo visible para el email permitido.
  const paymentMethods = allMethods.filter(
    m => m.id !== 'PLEXO' || (!!user?.email && user.email.toLowerCase() === allowedEmail),
  );

  return (
    <>
      {' '}
      <Text fontWeight="semibold" fontSize="1.25rem" p="1rem" pt="0.25rem">
        Elige el método de pago
      </Text>
      <RadioGroup onChange={handlePaymentChange} value={paymentMethod} px={{ base: '0', md: '1.5rem' }}>
        <Flex flexDir="column">
          {paymentMethods.map((method, index) => (
            <Flex
              key={index}
              justifyContent="space-between"
              alignItems="center"
              cursor="pointer"
              p="1.25rem"
              borderTop={index != 0 ? '1px' : 0}
              borderColor="blackAlpha.50"
              fontSize="1.125rem"
              _hover={{ bg: 'blackAlpha.50' }}
              onClick={() => handlePaymentChange(method.id)}
            >
              <Flex gap="2rem" w="100%" alignItems="center">
                <Radio value={method.id} colorScheme="primary" size="lg" />
                <Flex
                  flexDir={{ base: 'column', md: 'row' }}
                  gap={{ base: '1rem', md: '2rem' }}
                  w="100%"
                  alignItems="center"
                >
                  <Flex w="7rem" h="2.5rem" alignItems="center">
                    <Image src={`${BP}/assets/payment-methods/${method.id}.svg`} alt={method.name} w="7rem" h="2.5rem" />
                  </Flex>
                  <Flex w="100%" flexDir="column" gap="0.5rem">
                    <Text fontSize="0.875rem">{method.description}</Text>
                    {method.id === 'PLEXO' && <PlexoBrands />}
                  </Flex>
                </Flex>
              </Flex>
            </Flex>
          ))}
        </Flex>
      </RadioGroup>
    </>
  );
};
