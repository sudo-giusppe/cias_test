# América Sustentable · Mockup

Mockup navegable en **TypeScript** para la red académica América Sustentable. Construido con Next.js 16 (App Router), React 19, Tailwind CSS 4, lucide-react, Motion y Three.js WebGPU/TSL.

## Rutas

| Ruta | Contenido |
| --- | --- |
| `/` | Home institucional: propuesta de valor, tres pilares, red y actualidad. |
| `/conferencia` | VII CIAS 2027: convocatoria, fechas, líneas temáticas, sedes, cuotas, programa, comités y FAQ. |
| `/cursos` | Programa único de capacitación aplicada en economía circular, cambio climático y gestión de residuos. |
| `/gestion` | Software de gestión sustentable alineado a Ley REP. |

Dentro de `/gestion`, cada módulo tiene deep link por hash:

- `/gestion#resumen`
- `/gestion#rep` — cumplimiento Ley 20.920, flujos y metas
- `/gestion#lca` — inventario openLCA, impactos y escenarios
- `/gestion#riesgo` — matriz 5×5 y registro de riesgos
- `/gestion#humanitaria` — emergencia activa, necesidades y logística
- `/gestion#cumplimiento` — marcos normativos, auditorías y no conformidades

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

- Datos, métricas y cursos son ficticios y sirven para demostración visual.
- El mapa de contribuciones por país es una muestra ilustrativa; no representa el conteo oficial de la conferencia.
- Los logos de CAS, UST, UACJ, UABC y UNAB se obtuvieron del sitio original y están en `public/brand/`.
- Los botones de acciones internas (exportar, nuevo registro, inscribirme) son estáticos.
- Los enlaces externos de la conferencia apuntan a la convocatoria y al canal reales.
- No hay backend, autenticación ni persistencia.
