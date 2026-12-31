// Ejecuta `next dev` en el puerto 3000 y abre el navegador cuando el servidor responde.
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const nextBin = path.join(root, "node_modules", "next", "dist", "bin", "next");

if (!existsSync(nextBin)) {
  console.error("No se encontró Next.js. Ejecuta `npm install` primero.");
  process.exit(1);
}

const port = process.env.PORT ?? "3000";
const url = `http://localhost:${port}`;

const dev = spawn(process.execPath, [nextBin, "dev", "--port", port], {
  cwd: root,
  stdio: "inherit",
});

let opened = false;

function openBrowser() {
  if (opened) return;
  opened = true;

  const [cmd, args] =
    process.platform === "win32"
      ? ["cmd", ["/c", "start", "", url]]
      : process.platform === "darwin"
        ? ["open", [url]]
        : ["xdg-open", [url]];

  const opener = spawn(cmd, args, { detached: true, stdio: "ignore" });
  opener.on("error", () => {
    console.log(`Abre el navegador en ${url}`);
  });
  opener.unref();
}

async function waitForServer() {
  while (dev.exitCode === null) {
    try {
      const res = await fetch(url);
      if (res.status < 500) {
        openBrowser();
        return;
      }
    } catch {
      // El servidor aún no está listo.
    }
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
}

waitForServer();

dev.on("exit", (code) => {
  process.exit(code ?? 0);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => dev.kill(signal));
}
