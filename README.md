# Gestor Académico UNSA 2026-B (Multi-Usuario + GitHub)

Proyecto web estático listo para subir a **GitHub** y publicar con **GitHub Pages**, con la interfaz de `aa.html` reparada y mejorada:

- **Acceso por código simple:**
  - Tu código personal con tus notas ya precargadas es **`UNSA-2026`**.
  - Cualquier otro usuario puede entrar escribiendo su propio código simple (ej. `JUAN-01`) o generando uno nuevo con **✨ Nuevo código**; su perfil empieza con la plantilla de los 9 cursos limpia (sin tus notas) y se guarda por separado.
- **Rueda del mouse en notas:** pasa el cursor sobre cualquier nota y gira la rueda (`±1`, `±0.5`, `±0.1`, o `Shift` para ajuste fino).
- **Modo Simulación:** prueba notas y sustitutorio antes de aplicarlas como reales.
- **Radar de prioridades, PPA histórico, gráfico SVG, sub-calculadora de continua, tareas, asistencia y Pomodoro.**

---

## Cómo publicarlo en GitHub Pages

1. Crea un repositorio en GitHub (por ejemplo `gestor-academico-unsa`).
2. Sube todo el contenido de esta carpeta (`index.html`, `data/`, `cloudflare-worker/`, `README.md`) a la rama `main`.
3. Ve a **Settings → Pages** en tu repositorio, elige **Deploy from a branch**, selecciona `main` / `/ (root)` y guarda.
4. En ~1 minuto tendrás tu enlace web funcionando (ej. `https://tuusuario.github.io/gestor-academico-unsa/`).

---

## Cómo hacer que los cambios se guarden en GitHub

Tienes **2 opciones** desde el botón **`☁️ GitHub`** dentro de la página:

### Opción 1: Automático para cualquier usuario solo con su código (Cloudflare Worker gratis)
1. Crea una cuenta gratis en [Cloudflare Workers](https://workers.cloudflare.com/) y crea un nuevo Worker.
2. Pega el código de [`cloudflare-worker/worker.js`](cloudflare-worker/worker.js) y despliega el Worker.
3. En **Settings → Variables and Secrets** del Worker agrega:
   - `GITHUB_REPO`: `tuusuario/gestor-academico-unsa`
   - `GITHUB_BRANCH`: `main`
   - `GITHUB_TOKEN` (tipo **Secret**): tu Fine-grained Personal Access Token de GitHub con permiso `Contents: Read and write` solo para ese repositorio.
4. Copia la URL de tu Worker (ej. `https://unsa-notas.tuusuario.workers.dev`) y pégala en la constante `DEFAULT_SYNC_WORKER_URL` dentro de `index.html` (o en el botón `☁️ GitHub` de la web).
5. Desde ese momento, tú o cualquier usuario que entre solo con su código simple guardará sus cambios automáticamente en `data/users/<hash>.json` dentro de tu repositorio de GitHub.

### Opción 2: Directo desde tu navegador (sin Cloudflare Worker)
1. Abre la web, entra con tu código (`UNSA-2026`) y haz clic en **`☁️ GitHub`**.
2. Selecciona la pestaña **Directo con Token**, escribe `tuusuario/gestor-academico-unsa`, rama `main` y pega tu GitHub Token.
3. El token se guarda **únicamente en el `localStorage` de tu navegador** (nunca en el código del repositorio).
