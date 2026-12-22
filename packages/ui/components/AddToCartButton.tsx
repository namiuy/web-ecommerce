import { Icon, Spinner, useToast } from '@chakra-ui/react';
import { Button, Skeleton } from 'ui';
import { BiSolidShoppingBag } from 'react-icons/bi';
import { useCart, trackAddToCart } from 'shared';
import { ProductActionProps } from '../templates/ProductDetail';
import lscache from 'lscache';
import { useRouter } from 'next/router';

export const AddToCartButton = ({ isLoading, product, quantity }: ProductActionProps) => {
  const toast = useToast();
  const router = useRouter();

  const onError = (error: string) => {
    if (error == 'Stock Insuficiente') {
      toast({
        title: 'No se pudieron agregar todos los productos',
        status: 'warning',
        duration: 3000,
        isClosable: false,
      });
    }
    if (error == 'No se Agrego') {
      toast({
        title: 'No hay stock suficiente',
        status: 'error',
        duration: 3000,
        isClosable: false,
      });
    }
  };

  const { addToCart, isLoading: isLoadingAdd } = useCart({ onError });

  const handleAddToCart = () => {
    const isLoggedIn = !!lscache.get('user')?.id;
    if (!isLoggedIn) {
      toast({
        title: 'Inicia sesion para agregar al carrito',
        description: 'Necesitas una cuenta para comprar',
        status: 'info',
        duration: 4000,
        isClosable: true,
      });
      sessionStorage.setItem('redirectAfterLogin', router.asPath);
      router.push('/iniciar');
      return;
    }
    addToCart(product!!.id, quantity!!);
    trackAddToCart({ item_id: String(product!!.id), item_name: product?.name, price: product?.price, quantity: quantity!! });
  };

  return (
    <>
      {isLoading ? (
        <>
          <Skeleton w="100%" h="2.75rem" my="1rem" />
          {/* <Skeleton w="100%" h="2.75rem" /> */}
        </>
      ) : (
        <>
          <Button
            width="100%"
            height="2.75rem"
            borderRadius="0.5rem"
            bg="secondary.main"
            color="white"
            border="2px"
            borderColor="secondary.main"
            _hover={{ backgroundColor: 'primary.main', borderColor: 'primary.main' }}
            isDisabled={!product || product?.stock != 'AV' || isLoadingAdd}
            onClick={handleAddToCart}
          >
            {isLoadingAdd ? (
              <Spinner />
            ) : (
              <>
                AGREGAR AL CARRITO <Icon as={BiSolidShoppingBag} ml="5px" boxSize="4" mb="3px" />
              </>
            )}
          </Button>
          {/* <Button
            width="100%"
            height="2.75rem"
            borderRadius="0.5rem"
            bg="primary.main"
            color="white"
            my="1rem"
            _hover={{ backgroundColor: 'secondary.main' }}
            isDisabled={!product || product?.stock != 'AV' || isLoadingAdd}
          >
            {isLoadingAdd ? (
              <Spinner />
            ) : (
              <>
                COMPRAR <Icon as={BiSolidShoppingBag} ml="5px" boxSize="4" mb="3px" />
              </>
            )}
          </Button> */}
        </>
      )}
    </>
  );
};
