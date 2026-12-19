# Gestor Académico UNSA 2026-B (Multi-Usuario + Nube + Armador de Horarios)

Proyecto web estático listo para subir a **GitHub** y publicar con **GitHub Pages**, enfocado en **Ingeniería Electrónica UNSA (Plan 2025)**:

- **Acceso y Registro Súper Fácil:**
  - Tu cuenta personal precargada (`2026-A` + `2026-B` + `2027-A`) entra con **`UNSA-2026`** y PIN **`123456`**.
  - Cualquier estudiante nuevo puede usar la pestaña **`📝 Registrarme fácil`**: elige un usuario, un PIN de 6 dígitos y su ciclo de inicio (Plan 2025), y entra al instante sin confirmaciones por correo.
- **Armador de Horarios & Simulador de Cruces (`🗓️ Horarios`):**
  - Importa opciones de grupos desde JSON (incluye [`horarios_ejemplo_2027A.json`](horarios_ejemplo_2027A.json)) o agrega bloques manualmente.
  - Detecta cruces automáticamente y calcula combinaciones sin cruces (`⚡ Auto-armar sin cruces`).
  - Exporta tu horario terminado en **Imagen PNG** de alta resolución, **PDF bonito** (hoja de impresión dedicada) o **Excel nativo (`.xlsx`)** con colores y resumen de matrícula.
- **Malla Curricular Plan 2025 + Prerrequisitos + Radiografía UNSA + Rueda del mouse + Modo Simulación + Agenda de Entregas + Pomodoro.**

---

## Cómo publicarlo en GitHub Pages

1. Sube todo el contenido de esta carpeta (`index.html`, `horarios_ejemplo_2027A.json`, `supabase/`, `data/`, `cloudflare-worker/`, `README.md`) a la rama `main` de tu repositorio.
2. En **Settings → Pages**, elige **Deploy from a branch** (`main` / `/ (root)`) y guarda.

---

## Opciones de Nube (`☁️ Nube` en la barra superior)

1. **Cloudflare Worker (ya preconfigurado en `DEFAULT_SYNC_WORKER_URL`):** guarda automáticamente en `data/users/<hash>.json` dentro de GitHub.
2. **Supabase (PostgreSQL ultrarrápido):** crea un proyecto gratis en Supabase, ejecuta [`supabase/setup.sql`](supabase/setup.sql) en su SQL Editor y pega tu `Project URL` y `anon public key` en la pestaña **⚡ Supabase** del botón `☁️ Nube` (o en `DEFAULT_SUPABASE_URL` y `DEFAULT_SUPABASE_ANON_KEY` dentro de `index.html`).
3. **GitHub Token directo:** conecta directo desde el navegador guardando el token solo en `localStorage`.
