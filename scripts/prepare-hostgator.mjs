import { rm, writeFile } from "node:fs/promises";

const outDir = new URL("../out/", import.meta.url);

// En producción estas secciones no deben existir: si los HTML quedan en el
// export estático, Apache los sirve con HTTP 200 aunque muestren el 404 de Next.
await rm(new URL("cursos/", outDir), { recursive: true, force: true });
await rm(new URL("gestion/", outDir), { recursive: true, force: true });

const htaccess = `DirectoryIndex index.html
AddDefaultCharset utf-8
ErrorDocument 404 /404.html

# Secciones en desarrollo: no deben ser accesibles en producción.
RedirectMatch 404 ^/(cursos|gestion)(/.*)?$
`;

await writeFile(new URL(".htaccess", outDir), htaccess, "utf8");
