import type { AppProps } from 'next/app';
import Head from 'next/head';
import Script from 'next/script';
import { ChakraProvider } from '@chakra-ui/react';
import { AppContextProvider, getKeys } from 'shared';
import { ThemeProvider, WhatsApp } from 'ui';
import { theme as themeClima } from '../theme/clima.theme';
import { theme as themeElectric } from '../theme/electric.theme';
import { theme as themeNami } from '../theme/nami.theme';
import { theme as themeTools } from '../theme/tools.theme';
import { theme as themeRobotec } from '../theme/robotec.theme';
import ReactGA from 'react-ga4';
import { createElement, useEffect } from 'react';

const themes: Record<string, Record<string, any>> = {
  AUTOPARTS: themeNami,
  CLIMA: themeClima,
  TOOLS: themeTools,
  ELECTRIC: themeElectric,
  ROBOTEC: themeRobotec,
};

const App = ({ Component, pageProps }: AppProps) => {
  // envId inlineado en build (NEXT_PUBLIC_ENV_ID, derivado de ID en next.config): mismo valor
  // en server y cliente -> el theme y el favicon se resuelven en el PRIMER render, sin flash
  // ni hydration mismatch. (Antes arrancaban en "tools" y un useEffect los cambiaba a Robotec.)
  const envId = process.env.NEXT_PUBLIC_ENV_ID ?? '';
  const isRobotec = envId === 'ROBOTEC';
  const currentTheme = themes[envId] || themeTools;
  const faviconPath = isRobotec ? '/favicon-robotec.ico' : '/favicon-tools.ico';

  // Google Analytics: solo efecto de cliente, no afecta el render.
  useEffect(() => {
    const { googleGaMeasurementId } = getKeys();
    if (googleGaMeasurementId && !ReactGA.isInitialized) {
      ReactGA.initialize(googleGaMeasurementId);
    }
  }, []);

  return (
    <>
      <Head>
        <link rel="icon" type="image/x-icon" href={faviconPath} />
      </Head>
      <AppContextProvider>
        <ChakraProvider>
          <ThemeProvider theme={currentTheme}>
            <Component {...pageProps} />
            <WhatsApp />
            {isRobotec && (
              <>
                {/* Carpincho Viajero: bienvenida + asistente con voz (ver public/carpincho-avatar.js) */}
                <Script src="/carpincho-avatar.js" strategy="afterInteractive" />
                {createElement('carpincho-avatar', {
                  'ws-url': 'wss://ia.nami.com.uy/robotec',
                  'api-url': 'https://ia.nami.com.uy/robotec',
                  'products-api': 'https://api-ecommerce.robotec.com.uy',
                  'product-base': '/productos/',
                  whatsapp: '59899263226',
                  voice: 'off',
                  // canción del Carpincho Viajero en la principal, hasta que empiecen a usar el asistente
                  'music-src': '/carpincho-viajero.mp3',
                  'music-pages': '/',
                  'music-bpm': '97.5',
                  'music-volume': '0.35',
                })}
              </>
            )}
          </ThemeProvider>
        </ChakraProvider>
      </AppContextProvider>
    </>
  );
};

export default App;
