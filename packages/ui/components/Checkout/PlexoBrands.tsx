import { Flex, Image } from 'ui';
import { useEffect, useState } from 'react';

const BP = process.env.NEXT_PUBLIC_BASE_PATH || '';

type PlexoBrand = { id: string; name: string; type?: string; pictureUrl?: string };

// Mini-logos de las TARJETAS (crédito/débito) habilitadas en Plexo. Se traen por un
// proxy del propio storefront (evita CORS a pay.robotec) y se filtran a type=card,
// así quedan afuera redes de pago / bancos / Pix (Abitab, Redpagos, Edenred, etc.).
// Compartido entre la selección de método y la verificación final.
export const PlexoBrands = () => {
  const [brands, setBrands] = useState<PlexoBrand[]>([]);
  useEffect(() => {
    fetch(`${BP}/api/plexo/methods`)
      .then(res => (res.ok ? res.json() : []))
      .then((data: PlexoBrand[]) => {
        if (Array.isArray(data)) setBrands(data.filter(m => (m.type || '').toLowerCase() === 'card'));
      })
      .catch(() => {});
  }, []);
  if (brands.length === 0) return null;
  return (
    <Flex gap="0.5rem" alignItems="center" flexWrap="wrap">
      {brands.map(b => (
        <Image key={b.id} src={b.pictureUrl} alt={b.name} title={b.name} h="1.5rem" w="auto" />
      ))}
    </Flex>
  );
};
