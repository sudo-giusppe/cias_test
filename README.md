# América Sustentable · Mockup

Mockup navegable en **TypeScript** para la red académica América Sustentable. Construido con Next.js 16 (App Router), React 19, Tailwind CSS 4, lucide-react, Motion y Three.js WebGPU/TSL.

## Rutas

| Ruta | Contenido |
| --- | --- |
| `/` | Home institucional: propuesta de valor, tres pilares, red y actualidad. |
| `/conferencia` | VII CIAS 2027: convocatoria, fechas, líneas temáticas, sedes, cuotas, programa, comités y FAQ. |
| `/biblioteca` | Biblioteca de papers y publicaciones. |

## Desarrollo

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`.

Build de producción:

```bash
npm run build
npm start
```

## Alcance del mockup

- Datos y métricas son ficticios y sirven para demostración visual.
- El mapa de contribuciones por país es una muestra ilustrativa; no representa el conteo oficial de la conferencia.
- Los logos de CAS, UST, UACJ, UABC y UNAB se obtuvieron del sitio original y están en `public/brand/`.
- Los botones de acciones internas (exportar, nuevo registro, inscribirme) son estáticos.
- Los enlaces externos de la conferencia apuntan a la convocatoria y al canal reales.
- No hay backend, autenticación ni persistencia.
