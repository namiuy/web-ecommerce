import { Box, Container, Head, Text, GaPage } from 'ui';
import { Heading, SimpleGrid, Link, UnorderedList, ListItem, Flex, HStack, VStack, Divider, Button } from '@chakra-ui/react';
import { NavBar, Footer } from '../components';
import { NextPage } from 'next';
import {
  HOME_DESCRIPTION,
  SITE_URL,
  getBranches,
  organizationJsonLd,
  websiteJsonLd,
  faqJsonLd,
} from '../lib/seo';

const PRODUCT_LINES = [
  'Radiadores de agua y de aceite',
  'Intercoolers',
  'Condensadores y compresores de aire acondicionado',
  'Electroventiladores y viscosos',
  'Bombas de agua',
  'Insumos de inyección electrónica',
  'Herramientas de diagnóstico y equipamiento para talleres',
];

const FAQS = [
  {
    q: '¿Qué vende Nami Autopartes?',
    a: 'Repuestos para sistemas de enfriamiento y aire acondicionado de vehículos livianos y pesados: radiadores, intercoolers, condensadores, compresores, electroventiladores, viscosos, bombas de agua y radiadores de aceite, además de insumos de inyección electrónica y herramientas de diagnóstico para talleres.',
  },
  {
    q: '¿Dónde está Nami Autopartes?',
    a: 'Tenemos dos locales en Montevideo: Bvar. Artigas 3397 casi Gral. Flores, y Cerro Largo 1518 esquina Piedra Alta. Atendemos de lunes a viernes de 8:00 a 12:30 y de 13:30 a 18:00.',
  },
  {
    q: '¿Hacen envíos?',
    a: 'Sí. Enviamos a domicilio en Montevideo y Área Metropolitana, y al interior del país por la empresa de transporte que el cliente indique.',
  },
  {
    q: '¿Cómo encuentro el repuesto para mi vehículo?',
    a: 'En la sección Productos se puede buscar por texto, por código del repuesto, o eligiendo tipo de producto, marca y modelo del vehículo. También se puede consultar por WhatsApp.',
  },
  {
    q: '¿Los precios incluyen IVA?',
    a: 'Sí, los precios publicados están en pesos uruguayos e incluyen IVA.',
  },
  {
    q: '¿Qué marcas trabajan?',
    a: 'Somos representantes y distribuidores de marcas como Behr, Valeo, Visconde y Delphi, entre otras.',
  },
];

const HomePage: NextPage = () => {
  const branches = getBranches();
  return (
    <GaPage page="Home">
      <>
        <Head
          title="Nami Autopartes | Radiadores, aire acondicionado y repuestos de enfriamiento en Montevideo"
          description={HOME_DESCRIPTION}
          canonical={`${SITE_URL}/`}
          jsonLd={[organizationJsonLd(), websiteJsonLd(), faqJsonLd(FAQS)]}
        />
        <NavBar />

        {/* Hero */}
        <Box bg="white" pt={{ base: '3rem', md: '5rem' }} pb={{ base: '2rem', md: '4rem' }}>
          <Box maxW="900px" mx="auto" px={{ base: '1.5rem', md: '2rem' }}>
            <Text color="orange.500" fontWeight="600" fontSize="sm" letterSpacing="0.15em" textTransform="uppercase" mb={3}>
              NAMI AUTOPARTES
            </Text>
            <Heading as="h1" fontSize={{ base: '2xl', md: '4xl', lg: '5xl' }} fontWeight="800" lineHeight="1.1" mb={4} color="gray.900">
              Repuestos de enfriamiento y aire acondicionado.
            </Heading>
            <Text fontSize={{ base: 'md', md: 'lg' }} color="gray.500" maxW="600px" mb={6} lineHeight="1.7">
              Desde 1986 en Montevideo. Radiadores, condensadores, compresores, intercoolers y mas para vehiculos livianos y pesados. Envios a todo Uruguay.
            </Text>
            <Link href="/productos" _hover={{ textDecoration: 'none' }}>
              <Button bg="orange.500" color="white" size="lg" borderRadius="full" px={8}
                _hover={{ bg: 'orange.600' }} fontWeight="600">
                Buscar repuestos &rarr;
              </Button>
            </Link>
          </Box>
        </Box>

        {/* Productos */}
        <Box bg="gray.50" py={{ base: '3rem', md: '4rem' }}>
          <Box maxW="900px" mx="auto" px={{ base: '1.5rem', md: '2rem' }}>
            <Text color="orange.500" fontWeight="600" fontSize="sm" letterSpacing="0.15em" textTransform="uppercase" mb={3}>
              PRODUCTOS
            </Text>
            <Heading as="h2" fontSize={{ base: 'xl', md: '2xl' }} fontWeight="700" mb={6} color="gray.900">
              Todo para el sistema de enfriamiento de tu vehiculo.
            </Heading>
            <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4}>
              {[
                { name: 'Radiadores', desc: 'Agua y aceite, livianos y pesados' },
                { name: 'Aire Acondicionado', desc: 'Condensadores, compresores, evaporadores' },
                { name: 'Intercoolers', desc: 'Para todos los vehiculos' },
                { name: 'Electroventiladores', desc: 'Viscosos y bombas de agua' },
              ].map(p => (
                <Box key={p.name} bg="white" p={{ base: 4, md: 5 }} borderRadius="xl" border="1px solid" borderColor="gray.100"
                  transition="all 0.2s" _hover={{ shadow: 'md', borderColor: 'orange.200', transform: 'translateY(-2px)' }}>
                  <Text fontWeight="700" fontSize={{ base: 'sm', md: 'md' }} color="gray.900" mb={1}>{p.name}</Text>
                  <Text fontSize="xs" color="gray.500" lineHeight="1.5">{p.desc}</Text>
                </Box>
              ))}
            </SimpleGrid>
          </Box>
        </Box>

        {/* Marcas */}
        <Box bg="white" py={{ base: '2.5rem', md: '3.5rem' }}>
          <Box maxW="900px" mx="auto" px={{ base: '1.5rem', md: '2rem' }}>
            <Text color="orange.500" fontWeight="600" fontSize="sm" letterSpacing="0.15em" textTransform="uppercase" mb={3}>
              MARCAS
            </Text>
            <Heading as="h2" fontSize={{ base: 'xl', md: '2xl' }} fontWeight="700" mb={5} color="gray.900">
              Representantes y distribuidores.
            </Heading>
            <HStack spacing={{ base: 4, md: 8 }} flexWrap="wrap">
              {['Behr', 'Valeo', 'Visconde', 'Delphi'].map(b => (
                <Text key={b} fontSize={{ base: 'lg', md: '2xl' }} fontWeight="700" color="gray.300" letterSpacing="0.05em">{b}</Text>
              ))}
            </HStack>
          </Box>
        </Box>

        {/* Servicios */}
        <Box bg="gray.50" py={{ base: '3rem', md: '4rem' }}>
          <Box maxW="900px" mx="auto" px={{ base: '1.5rem', md: '2rem' }}>
            <Text color="orange.500" fontWeight="600" fontSize="sm" letterSpacing="0.15em" textTransform="uppercase" mb={3}>
              SERVICIOS
            </Text>
            <Heading as="h2" fontSize={{ base: 'xl', md: '2xl' }} fontWeight="700" mb={5} color="gray.900">
              Mas que repuestos.
            </Heading>
            <VStack align="start" spacing={4}>
              {[
                { title: 'Reparacion de radiadores', desc: 'Mantenimiento y reparacion de radiadores y sistemas de enfriamiento.' },
                { title: 'Aire acondicionado', desc: 'Instalacion en vehiculos 0 km y reparacion de equipos existentes.' },
                { title: 'Equipamiento para talleres', desc: 'Servicio postventa de elevadores, scanners, balanceadoras y alineadoras.' },
              ].map(s => (
                <Box key={s.title}>
                  <Text fontWeight="700" color="gray.900" mb={0.5}>{s.title}</Text>
                  <Text color="gray.500" fontSize="sm">{s.desc}</Text>
                </Box>
              ))}
            </VStack>
          </Box>
        </Box>

        {/* Locales */}
        <Box bg="white" py={{ base: '3rem', md: '4rem' }}>
          <Box maxW="900px" mx="auto" px={{ base: '1.5rem', md: '2rem' }}>
            <Text color="orange.500" fontWeight="600" fontSize="sm" letterSpacing="0.15em" textTransform="uppercase" mb={3}>
              LOCALES
            </Text>
            <Heading as="h2" fontSize={{ base: 'xl', md: '2xl' }} fontWeight="700" mb={5} color="gray.900">
              Dos locales en Montevideo.
            </Heading>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
              {branches.map(b => (
                <Box key={b.address} bg="gray.50" p={5} borderRadius="xl">
                  <Text fontWeight="700" color="gray.900" mb={2}>
                    {b.address}{b.addressDetail ? `, ${b.addressDetail}` : ''}
                  </Text>
                  {b.schedule && <Text fontSize="sm" color="gray.500" mb={1}>{b.schedule}</Text>}
                  {b.phone && b.phone.length > 0 && <Text fontSize="sm" color="gray.600">Tel: {b.phone.map(p => p.text).join(' / ')}</Text>}
                  {b.whatsApp && (
                    <Link href={`https://wa.me/${b.whatsApp.number}`} fontSize="sm" color="green.500" fontWeight="600"
                      _hover={{ color: 'green.600' }}>
                      WhatsApp {b.whatsApp.text}
                    </Link>
                  )}
                </Box>
              ))}
            </SimpleGrid>
            <Text mt={4} fontSize="sm" color="gray.500">
              Correo: <Link href="mailto:ventas@nami.com.uy" color="orange.500">ventas@nami.com.uy</Link>
            </Text>
          </Box>
        </Box>

        {/* FAQs */}
        <Box bg="gray.50" py={{ base: '3rem', md: '4rem' }}>
          <Box maxW="900px" mx="auto" px={{ base: '1.5rem', md: '2rem' }}>
            <Text color="orange.500" fontWeight="600" fontSize="sm" letterSpacing="0.15em" textTransform="uppercase" mb={3}>
              PREGUNTAS FRECUENTES
            </Text>
            <VStack align="start" spacing={5} divider={<Divider />}>
              {FAQS.map(f => (
                <Box key={f.q}>
                  <Heading as="h3" fontSize="md" fontWeight="700" color="gray.900" mb={1}>{f.q}</Heading>
                  <Text color="gray.500" fontSize="sm" lineHeight="1.7">{f.a}</Text>
                </Box>
              ))}
            </VStack>
          </Box>
        </Box>

        <Footer />
      </>
    </GaPage>
  );
};

export default HomePage;
