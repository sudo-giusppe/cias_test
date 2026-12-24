/**
 * Feature flags de secciones en desarrollo (Cursos y Software).
 *
 * `NEXT_PUBLIC_*` se evalúa en build, de modo que el HTML que genera Vercel es
 * consistente entre el servidor y el cliente. Vercel expone `VERCEL_ENV` como
 * `production` en la rama de producción, `preview` en previews y `development`
 * en local, por lo que `develop` sigue mostrando las secciones.
 */
export const showDevelopmentSections =
  process.env.NEXT_PUBLIC_VERCEL_ENV !== "production";
