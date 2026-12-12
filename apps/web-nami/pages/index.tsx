'use client';

import { Flex, Box, Banner, Container, Head, ProductListSection, Brands, GaPage, Categories, Text } from 'ui';
import { SimpleGrid, HStack } from '@chakra-ui/react';
import { NavBar, Footer } from '../components';
import { NextPage } from 'next';
import { getEnvId } from 'shared';

const _bg = 'brand.background';
const envId = getEnvId();

const CategoryCard = ({ icon, title, desc }: { icon: string; title: string; desc: string }) => (
  <Box
    bg="rgba(255,255,255,0.08)"
    borderRadius="xl"
    p={{ base: 3, md: 4 }}
    textAlign="center"
    transition="all 0.2s"
    _hover={{ bg: 'rgba(255,255,255,0.14)', transform: 'translateY(-2px)' }}
    cursor="pointer"
    border="1px solid rgba(255,255,255,0.1)"
  >
    <Text fontSize={{ base: '2xl', md: '3xl' }} mb={1}>{icon}</Text>
    <Text fontWeight="700" fontSize={{ base: 'sm', md: 'md' }} color="white">{title}</Text>
    <Text fontSize="xs" color="whiteAlpha.700" mt={0.5}>{desc}</Text>
  </Box>
);

const MejoraBanner = () => (
  <Box
    bg="linear-gradient(135deg, #0d0d0d 0%, #1a1a2e 40%, #16213e 70%, #0f3460 100%)"
    color="white"
    py={{ base: '2.5rem', md: '3.5rem' }}
    px={{ base: '1.5rem', md: '3rem' }}
    borderRadius="xl"
    mx={{ base: '0.5rem', md: '1.5rem' }}
    mt="0.5rem"
    position="relative"
    overflow="hidden"
  >
    <Box
      position="absolute" top="0" right="0" bottom="0" left="0"
      bg="radial-gradient(circle at 80% 20%, rgba(0,176,231,0.12) 0%, transparent 50%)"
      pointerEvents="none"
    />

    <Flex direction="column" align="center" position="relative" zIndex={1}>
      <Text
        fontSize={{ base: '2xl', md: '4xl' }}
        fontWeight="800"
        letterSpacing="0.05em"
        mb={1}
      >
        <Box as="span" color="#00B0E7">R</Box>OBOTEC
      </Text>
      <Text
        fontSize={{ base: 'md', md: 'xl' }}
        fontWeight="300"
        color="whiteAlpha.800"
        letterSpacing="0.15em"
        textTransform="uppercase"
        mb={{ base: 4, md: 6 }}
      >
        Tecnologia para crear
      </Text>

      <SimpleGrid columns={{ base: 2, md: 4 }} spacing={{ base: 3, md: 5 }} w="100%" maxW="700px" mb={{ base: 5, md: 7 }}>
        <CategoryCard icon="&#9881;" title="Electronica" desc="Componentes y modulos" />
        <CategoryCard icon="&#9881;" title="Impresion 3D" desc="Filamentos e impresoras" />
        <CategoryCard icon="&#9881;" title="Robotica" desc="Kits y plataformas" />
        <CategoryCard icon="&#9881;" title="IoT" desc="Sensores y conectividad" />
      </SimpleGrid>

      <Flex
        direction={{ base: 'column', md: 'row' }}
        gap={{ base: 2, md: 6 }}
        align="center"
        fontSize={{ base: 'xs', md: 'sm' }}
        color="whiteAlpha.800"
        mb={3}
      >
        <HStack spacing={1.5}>
          <Text color="#00B0E7" fontWeight="bold">&#9679;</Text>
          <Text>Joanico 3258, Montevideo</Text>
        </HStack>
        <HStack spacing={1.5}>
          <Text color="#00B0E7" fontWeight="bold">&#9679;</Text>
          <Text>2480 7776</Text>
        </HStack>
        <HStack spacing={1.5}>
          <Text color="#00B0E7" fontWeight="bold">&#9679;</Text>
          <Box as="a" href="https://wa.me/59899263226" color="whiteAlpha.900" _hover={{ color: '#00B0E7' }}>
            WhatsApp 099 263 226
          </Box>
        </HStack>
      </Flex>

      <HStack spacing={1} fontSize="xs" color="whiteAlpha.600">
        <Text>Envios a todo Uruguay</Text>
        <Text>|</Text>
        <Text>Lun a Vie 9:00 - 18:00</Text>
        <Text>|</Text>
        <Box as="a" href="mailto:ventas@robotec.com.uy" color="#00B0E7" _hover={{ textDecoration: 'underline' }}>
          ventas@robotec.com.uy
        </Box>
      </HStack>
    </Flex>
  </Box>
);

const HomePage: NextPage = () => (
  <GaPage page="Home">
    <>
      <Head />
      <NavBar />
      <Container p="0" mb="2rem">
        <Flex direction="column" gap="2rem">
          {envId === 'ROBOTEC' ? <MejoraBanner /> : <Banner section="home_a" />}
          <Brands />
          <Categories />
        </Flex>
      </Container>
      <Box bg={_bg} pb={{ base: '2rem', lg: '4rem' }} pt={{ base: '1rem', lg: '0.5rem' }}>
        <ProductListSection name="home_a" />
      </Box>
      <Footer />
    </>
  </GaPage>
);

export default HomePage;
