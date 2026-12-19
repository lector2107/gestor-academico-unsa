# 📘 Guía Súper Simple del Gestor Académico UNSA (Explicado Paso a Paso)

Imagina que esta página web es como una **libreta mágica de videojuegos para tus estudios** en la UNSA (Ingeniería Electrónica). En lugar de hacer cuentas difíciles a mano o en papel, la libreta hace toda la matemática por ti, te avisa si estás en peligro y guarda todo en la nube (GitHub) para que lo veas desde tu celular o computadora.

---

## 🧩 1. ¿Para qué sirve cada botón y cada cajita? (Explicado fácil)

### 🔐 Pantalla de Entrada (Usuario y PIN de 6 números)
- **Qué hace:** Es como la llave de tu cuarto. Solo quien tiene tu **Usuario** (`UNSA-2026`) y tu **PIN de 6 números** (`123456` al inicio) puede entrar a ver y guardar sus notas.
- **Para otros amigos:** Si un compañero escribe otro nombre y otro PIN (o toca **✨ Nuevo usuario**), la página le crea una libreta vacía solo para él, sin mezclar sus notas con las tuyas.
- **Botón `⚙️` (al lado de tu nombre arriba):** Sirve para cambiar tu nombre de usuario y tu PIN de 6 números cuando quieras.
- **Botón `⇄` (al lado de tu nombre):** Cierra tu libreta para que otra persona pueda entrar con su código.

---

### 📚 Barra Superior (Tus herramientas rápidas)
1. **📚 Selector de Semestre (`2026-A`, `2026-B`, `2027-A`) y botón `+`:**
   - Sirve para viajar en el tiempo.
   - En **`2026-A`** están tus notas oficiales de 1er semestre (promedio `15.57` en `21` créditos).
   - En **`2026-B`** está tu 2do semestre actual.
   - En **`2027-A`** ya tienes listos los cursos que desbloqueaste para tu 3er semestre.
   - Con el botón **`+`** puedes crear cualquier otro ciclo usando la plantilla del Plan 2025.
2. **🗺️ Malla Plan 2025:**
   - Es el **mapa completo de los 5 años** de Ingeniería Electrónica (115 cursos).
   - Te pinta los cursos con colores como un semáforo:
     - ✅ **Verde:** Ya los aprobaste.
     - 📘 **Dorado:** Los estás llevando ahora.
     - 🔓 **Celeste:** ¡Disponibles! Ya cumpliste sus requisitos y te puedes matricular el próximo ciclo.
     - 🔒 **Gris:** Bloqueados porque todavía te falta aprobar algún curso anterior o juntar créditos (155 / 175 créditos para 5° año).
   - Si haces clic en cualquier curso, a la derecha aparece un **Inspector** que te muestra qué cursos necesita *antes* y qué cursos desbloquea *después*.
3. **☁️ GitHub:**
   - Conecta tu página con tu cuenta de GitHub (usando tu Cloudflare Worker) para que cualquier nota que cambies en la PC aparezca también en tu celular.
4. **🍅 Pomodoro (`25:00` ▶ ↺ ⇄):**
   - Es un reloj de estudio: cuentas 25 minutos concentrado estudiando, suena una campanita suave y luego te da 5 minutos de descanso.
5. **🖱️ Rueda (`ON / OFF` y `±1` / `±0.5` / `±0.1`):**
   - ¡Truco rápido! Si pones el mouse encima de cualquier nota y giras la ruedita del mouse hacia arriba o abajo, la nota sube o baja al instante sin tener que borrar ni escribir.
6. **🎛 Modo Simulación:**
   - Es como un **"modo borrador" o "qué pasaría si..."**. Puedes mover barras y probar notas imaginarias (*"¿qué pasa si saco 15 en el Ex3?"*) sin dañar tus notas reales. Si te gusta, tocas **Aplicar**; si no, tocas **Salir sin guardar** y todo sigue intacto.
7. **↶ Deshacer (`Ctrl+Z`):**
   - Si borraste o cambiaste una nota por error, te regresa un paso atrás.
8. **☀️ / 🌙 Tema, 🖨 Imprimir, ⬇ / ⬆ JSON, ↺ Reiniciar, `+ Curso`:**
   - Cambia entre modo oscuro y claro, imprime tu reporte, descarga una copia de seguridad (`.json`), carga una copia guardada o crea un curso nuevo.

---

### 📊 Los 4 Cuadros Grandes de Arriba (Tu tablero principal)
1. **PPS (Con Créditos):** Tu promedio ponderado del semestre (los cursos con más créditos pesan más en el promedio). Muestra el **proyectado** (cómo vas según lo evaluado) y el **acumulado** (cuántos puntos ya aseguraste de 20).
2. **Estado de Cursos:** Cuántos cursos ya pasaron la meta (ej. `10.5`) y cuántos siguen en progreso o riesgo.
3. **Avance del Semestre:** Qué porcentaje del semestre ya tiene nota puesta.
4. **Meta Global:** Normalmente `10.5` (porque en la UNSA `10.5` redondea a **`11` aprobado**), pero puedes subirlo a `14` o `16` si quieres exigirte más.

---

### 🧰 Los 4 Paneles Inteligentes
1. **🎯 Radar de Prioridades:** Ordena tus cursos del **más urgente al más tranquilo**. El que pide más nota para aprobar sale primero para que sepas qué estudiar hoy.
2. **🎓 Simulador de PPA Histórico (Carrera):** Combina tu semestre anterior (`2026-A`: `15.57` en `21` créditos) con el actual (`2026-B`) para decirte cuál es tu **promedio general de toda la carrera** hasta hoy.
3. **📅 Agenda de Exámenes y Entregas:** Es tu recordatorio único. Puedes anotar fechas de exámenes, prácticas o laboratorios, filtrarlos por *"Esta semana"* y marcarlos con `✓` cuando los entregues.
4. **⚡ Radiografía Ing. Electrónica UNSA:** Te muestra:
   - Tu promedio en **cursos técnicos de carrera (`F/G`)** vs **cursos generales (`D/E`)**.
   - Si estás en **Tercio Superior (`≥ 14`)** o **Quinto Superior (`≥ 16`)**.
   - Cuántas **horas a la semana** (Teoría + Práctica) suman tus cursos.
   - Tus **3 cursos más críticos**, es decir, los que más cursos futuros desbloquean en la malla (como *Física II*, *Cálculo II* y *Álgebra Lineal*).

---

### 🃏 Cada Tarjeta de Curso
- **Etiquetas arriba:** Código oficial del Plan 2025 (`2501288`), tipo (`F · Estudios Específicos`), horas por semana (`1T · 4P`) y ciclo.
- **Franja `Requiere` / `Desbloquea`:** Te dice qué cursos necesitaste para llevarlo y **qué cursos del siguiente semestre se abren si lo apruebas**. Si estás cerca de jalar uno importante, te lanza una alerta roja.
- **Redondeo `UNSA 11 ✓`:** Al lado de tu nota decimal (ej. `10.55` en Física II), te muestra el entero oficial como sale en la libreta UNSA (`11 ✓`).
- **Examen Sustitutorio:** Si lo activas y pones una nota, automáticamente reemplaza la menor nota entre `Ex1` y `Ex2` (solo si te conviene).
- **🧮 Sub-calculadora de Continua:** Si tu `EC1` es el promedio de 4 prácticas o laboratorios, tocas la calculadorita, metes las 4 notas y la app calcula el promedio y lo coloca sola.
- **Pestañas abajo (`📊 Escenarios`, `✅ Tareas`, `📅 Asistencia & Apuntes`):**
  - *Escenarios:* Te dice *"si sacas 13 en esto, necesitas X en el final"*.
  - *Tareas:* Tu lista de cosas por estudiar en ese curso.
  - *Asistencia & Apuntes:* Controla que no bajes del 80% de asistencia (si bajas, avisa riesgo) y guarda apuntes rápidos.

---

## 💡 2. Consejos de cosas nuevas que podrías agregar después

1. **Archivo de Sílabos y Fórmulas por Curso:** Un botón dentro de cada curso para guardar enlaces a tu Google Drive, PDFs de libros (como tu libro de *Física II Electromagnetismo*) o un formulario rápido de leyes (Gauss, Faraday, Kirchhoff, Laplace).
2. **Calculadora de Inasistencias Permitidas:** Que no solo te diga tu porcentaje de asistencia actual, sino *"Te quedan máximo 2 faltas permitidas antes de bajar del 80%"*.
3. **Exportar a PDF bonito con tu Nombre y CUI:** Un botón para generar una "Boleta Simulada UNSA" parecida a tu Libreta de Notas oficial para guardarla al cierre de cada ciclo.
4. **Modo "App Instalable" (PWA):** Agregar dos archivitos (`manifest.json` y `sw.js`) para instalar la página como una app en la pantalla de inicio de tu celular Android/iPhone y usarla incluso sin Wi-Fi.
5. **Etiqueta de Docente y Grupo/Horario en cada curso:** Guardar el nombre del profesor, el salón/laboratorio y el enlace del aula virtual (Dutic / Classroom) dentro de cada tarjeta.

---

## 🚀 3. ¿En qué otros caminos puedes llevar este proyecto?

1. **Camino 1: Herramienta para toda la Escuela de Ingeniería Electrónica UNSA**
   - Como ya tiene la malla oficial 2025 y sistema de usuarios con PIN, puedes compartir el link con tus compañeros de promoción. Cada uno entra con su propio usuario y PIN y lleva su avance de carrera real.
2. **Camino 2: Tu Portafolio de Programación (GitHub / CV)**
   - Este proyecto demuestra que sabes **HTML, CSS moderno (Glassmorphism), JavaScript puro, gráficos SVG, manejo de estado, Cloudflare Workers (backend serverless) y GitHub API**. Si lo pules con capturas en tu `README.md`, sirve como un excelente proyecto real para mostrar en prácticas pre-profesionales.
3. **Camino 3: Asistente de Matrícula y Carrera (Versión Avanzada)**
   - Podrías agregar un **simulador de cruces de horarios** para antes de matricularte en `2027-A`: eliges los cursos que te desbloqueó la Malla Plan 2025, metes los horarios de los grupos A/B/C que publica la escuela, y la web te arma combinaciones sin cruces de horas.
4. **Camino 4: Migración a Base de Datos Real (Supabase / Firebase)**
   - Si algún día decenas de estudiantes usan tu página al mismo tiempo, puedes cambiar el Cloudflare Worker por **Supabase** (gratis) para que guardar datos sea instantáneo y con cuentas aún más rápidas que hacer commits en GitHub.
