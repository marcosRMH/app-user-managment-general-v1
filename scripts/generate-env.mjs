// Genera .env.production desde variables de entorno (GitHub Actions -> Variables).
// No editar a mano ni commitear el archivo generado.
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const target = join(root, '.env.production');

// Variables que el bundle necesita. Las URLs son obligatorias.
const vars = {
  VITE_URL_AUTH_API: { value: process.env.VITE_URL_AUTH_API, required: true },
  VITE_URL_USERS_API: { value: process.env.VITE_URL_USERS_API, required: true },
  VITE_URL_PORTFOLIO_API: { value: process.env.VITE_URL_PORTFOLIO_API, required: true },
  VITE_ENC_KEY: { value: process.env.VITE_ENC_KEY, required: true },
};

const missing = Object.entries(vars)
  .filter(([, v]) => v.required && !String(v.value ?? '').trim())
  .map(([k]) => k);

if (missing.length) {
  console.error(
    '\n  Faltan variables para el build:\n' +
      missing.map((k) => `   - ${k}`).join('\n') +
      '\n\n  Crealas en GitHub -> Settings -> Secrets and variables -> Actions -> Variables.\n',
  );
  process.exit(1);
}

const lines = [
  '# Generado por scripts/generate-env.mjs. No editar a mano ni commitear.',
  ...Object.entries(vars).map(([k, v]) => `${k}=${String(v.value).trim()}`),
  '',
];

writeFileSync(target, lines.join('\n'));
console.log(`[env] escrito en: ${target}`);
console.log(`[env] variables: ${Object.keys(vars).join(', ')}`);
