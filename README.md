# Latido Oncológico

**Latido Oncológico** es una aplicación web educativa en español para personas que sueñan con dedicarse a la oncología —desde estudiantes de bachillerato con curiosidad hasta estudiantes de primeros años de ciencias de la salud—. Funciona directamente desde un enlace en Safari (iPad, iPhone o escritorio) y navegadores modernos, sin cuentas, suscripciones ni servicios de inteligencia artificial.

El usuario adopta el papel de **estudiante observador** acompañando a un equipo oncológico: parte de lo que le importa a cada persona fuera del hospital, explora tejidos y hallazgos con rigor editorial, participa en el razonamiento del equipo y practica conversaciones humanas y empáticas.

> **Nota educativa:** Todos los personajes, expedientes y escenarios son íntegramente ficticios. La aplicación no ofrece orientación diagnóstica personal, prescripción, dosis ni estimaciones individuales, ni permite cargar documentos médicos reales.

---

## Qué incluye la primera edición

### Cinco secciones integradas
1. **Inicio**: acceso directo a la consulta inicial en un toque (o desde Historias en dos toques), continuación automática donde quedó la sesión y resumen de progreso local.
2. **Historias**: tres arcos clínicos educativos con expediente desbloqueado por etapas, términos médicos consultables y guardado automático:
   - **Elena · Quiero volver a mi aula** (4 encuentros completos): *Consulta* (diálogo ramificado + clasificación de evidencia), *Patología* (microscopio interactivo), *Comité de tumores* (clasificación de afirmaciones y justificación con hallazgos del expediente) y *Seguimiento* (recupera un detalle de la primera visita).
   - **Andrés · Necesito saber qué viene ahora** (2 encuentros): incertidumbre diagnóstica, por qué una sospecha requiere confirmación tisular y **línea de tiempo interactiva** repetible que relaciona pruebas, preguntas clínicas y próximos encuentros.
   - **Rosa · Lo que más me importa hoy** (2 encuentros): cuidados paliativos tempranos, **mapa de objetivos del cuidado** con trabajo coordinado del equipo y conversación de seguimiento familiar con alternativas y retroalimentación.
3. **Laboratorio**:
   - **Microscopio virtual** con zoom, desplazamiento táctil/arrastre/teclado/botones, cambio de tinción (H&E e inmunohistoquímica) y anotaciones ancladas a sus coordenadas al cambiar el aumento.
   - **Visor espacial 3D** del tejido y microambiente tumoral cargado bajo demanda (`Three.js`), con capas conmutables, rótulos y **respaldo 2D interactivo completo** automático si el dispositivo carece de WebGL o el renderizado 3D falla.
4. **Aprende**: 11 lecciones en 5 rutas (*Fundamentos del cáncer*, *Diagnóstico y estadificación*, *Tipos de tratamiento*, *Prevención y detección*, *Comunicación y seguimiento*), cada una con idea central, capa inicial, capa de profundización, ejemplo de los casos, pregunta de comprensión, enlaces cruzados y fuentes verificadas (NCI, OMS, IARC/OPS).
5. **Vocación**: compara cómo miran una misma situación 8 disciplinas del equipo (*Oncología Médica*, *Radioterapia*, *Cirugía Oncológica*, *Hematología Oncológica*, *Patología*, *Enfermería Oncológica*, *Psicooncología* y *Cuidados Paliativos*), diferenciando especialidades médicas de otras profesiones de la salud, junto con un **cuaderno personal guardado únicamente en el navegador**.

---

## Diseño y accesibilidad

- **Temas Marfil y Carbón** con acento granate y contraste verificado WCAG AA en textos, botones y foco visible (`:focus-visible`).
- **Adaptación iPad y iPhone**: en iPad horizontal (`≥ 960 px`), la conversación y el expediente se muestran en dos paneles simultáneos; en iPhone y orientación vertical, el hilo narrativo permanece limpio y el expediente se abre como hoja secundaria accesible (con cierre por tecla `Escape` y restauración de foco).
- **Soporte táctil, teclado, lector de pantalla y movimiento reducido**: controles con objetivo táctil `≥ 44 px`, escala tipográfica ajustable y preferencia explícita de movimiento reducido.
- **Guardado local resiliente**: formato versionado (`latido_oncologico_v1`) con saneamiento automático, recuperación ante almacenamiento corrupto y funcionamiento en memoria si el navegador bloquea `localStorage`.

---

## Desarrollo local

Requisitos: Node.js 22+ y npm.

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo (redirecciona automáticamente a /latido-oncologico/)
npm run dev

# Comprobar estilo y reglas de React/TypeScript
npm run lint

# Ejecutar pruebas unitarias y de integridad editorial (Vitest)
npm test

# Comprobar tipos y generar compilación de producción para GitHub Pages
npm run build

# Previsualizar localmente la compilación de producción bajo /latido-oncologico/
npm run preview
```

### Pruebas de extremo a extremo (Playwright)

El proyecto incluye pruebas E2E en [`e2e/app.spec.ts`](e2e/app.spec.ts) que recorren los tres casos completos, microscopio, visor 3D/respaldo 2D, cuaderno, resiliencia de almacenamiento, navegación por teclado y tamaños de iPhone e iPad en WebKit y Chromium:

```bash
# Instalar navegadores de Playwright la primera vez
npx playwright install webkit chromium

# Ejecutar la suite E2E contra la compilación de producción
npm run build && npm run test:e2e
```

---

## Publicación en GitHub Pages

El repositorio ya incluye el flujo automatizado [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), la configuración de subruta `/latido-oncologico/` en [`vite.config.ts`](vite.config.ts) y la redirección SPA en [`public/404.html`](public/404.html) + [`index.html`](index.html) para que cualquier enlace profundo pueda recargarse sin error 404.

Para activar o actualizar la publicación:
1. En el repositorio de GitHub, ir a **Settings → Pages**.
2. En **Build and deployment → Source**, elegir **GitHub Actions**.
3. Hacer `git push` a la rama `main` (o ejecutar el flujo manualmente desde la pestaña **Actions** con *Run workflow*).
4. El sitio queda publicado en: `https://<usuario>.github.io/latido-oncologico/`.

Si se publica bajo otra subruta o dominio raíz, basta con definir la variable de entorno `VITE_BASE_PATH` al compilar (por ejemplo, `VITE_BASE_PATH=/ npm run build`).

---

## Estructura del proyecto

```text
src/
  assets/illustrations/   # Ilustraciones editoriales originales de ambientación
  components/
    common/               # Texto con glosario consultable
    dossier/              # Panel de expediente por etapas
    lab/                  # Microscopio virtual, SVG histológico, visor 3D (lazy) y respaldo 2D
    notebook/             # Cuaderno personal local con aviso de privacidad
    stories/              # Motor interactivo de pasos (diálogo, clasificación, comité, línea de tiempo, metas)
  context/                # Estado global con autoguardado local
  data/                   # Contenido separado de los componentes (casos, lecciones, laboratorio, vocación, glosario)
  lib/                    # Enrutador bajo subruta y capa de persistencia versionada
  pages/                  # Las cinco secciones principales (Inicio, Historias, Laboratorio, Aprende, Vocación)
  types/                  # Esquema tipado de contenido y estado persistido
docs/
  FUENTES.md              # Registro completo de fuentes verificadas (título, URL, fecha) y procedencia visual
e2e/
  app.spec.ts             # Pruebas end-to-end en WebKit y Chromium
```

## Rigor editorial y fuentes

Consulta el catálogo completo de fuentes verificadas por lección y la declaración de procedencia de imágenes en [`docs/FUENTES.md`](docs/FUENTES.md).
