---
target_identity: src/app/page.tsx
captured_at: 2026-12-16T22:05:00Z
total_score: 27
max_score: 32
na_heuristics:
  - H7
  - H10
p0_count: 0
p1_count: 1
p2_count: 4
p3_count: 5
closed: false
---

# Impeccable Critique — `src/app/page.tsx`

## Design Health Score

| # | Heurística | Puntaje | Para el siguiente punto |
| --- | --- | --- | --- |
| H1 | Visibility of System Status | 3/4 | F3 → 4 |
| H2 | Match Between System & Real World | 3/4 | F1, F3 → 4 |
| H3 | User Control & Freedom | 4/4 | — |
| H4 | Consistency & Standards | 3/4 | F1, F2, F6 → 4 |
| H5 | Error Prevention | 4/4 | — |
| H6 | Recognition Rather Than Recall | 3/4 | F1, F7 → 4 |
| H7 | Flexibility & Efficiency | n/a | — |
| H8 | Aesthetic & Minimalist Design | 3/4 | F2, F4, F5 → 4 |
| H9 | Help Users Recognize, Diagnose & Recover from Errors | 4/4 | — |
| H10 | Help & Documentation | n/a | — |
| **Total** | **Design Health Score** | **27/32 (84% — Good)** | **Baseline previo: 23/32 (+4)** |

## Design Specificity Verdict

- **Evaluación visual y arquitectónica (LLM)**: **Distinctive / High Craft**. La dirección *Astronomical Monograph — α Lyrae* tiene voz editorial propia: tipografía Newsreader + IBM Plex con jerarquía nítida, ritmo de tres actos (`#f6f7fa` → `#eceff5` → `#131525` en claro), placas `16:10` sin badges flotantes sobre la interfaz y cero clichés de portfolio genérico (sin gradientes neón, sin píldoras de relleno, sin tarjetas bento forzadas).
- **Escaneo determinista (`impeccable detect`)**: No ejecutado en este contenedor Linux porque el binario incluido en `skill/impeccable` es exclusivo de Windows (`scripts/bin/windows-x64/impeccable.exe`). Sustituido por auditoría directa sobre CSS/TSX y verificación de craft-floor + Axe WCAG 2.1 AA (0 violaciones en claro y oscuro).
- **Visual overlays (`--overlays`)**: No aplicados por la misma restricción del binario Windows; las proporciones, envueltos y contrastes se auditaron directamente sobre capturas completas renderizadas en Chromium (`1440px` claro ES, `1440px` oscuro EN, `768px` claro ES, `390px` oscuro ES).

## Overall Impression

El portfolio dio un salto claro desde la evaluación anterior (`23/32` → `27/32`). Los tres `P1` previos quedaron cerrados con rigor: las tres fichas de proyectos comparten exactamente la misma jerarquía de acciones, los indicadores `Demo ↗` / `Vista previa ↗` viven en el borde inferior de cada placa sin tapar contenido, y el encabezado entra en una sola fila desde `360px` (también en español) sin subrayado flotante bajo `FG`. Las tres obras ahora representan fielmente su producto actual —capturas reales 2× para *Nattitor Operations* y *Vellura*, y un emblema `#060b14` sobre `#47a6ff` impecable para *Augma Core*—.

El único defecto `P1` que apareció tras esta iteración es de coherencia editorial: el **Hero**, la **metadata SEO** y **Sobre mí** siguen centrando el relato en *Supabase* (incluso en el principio *"Datos paginados en servidor"*), cuando el proyecto `01 — Nattitor Operations` migró a **SQLite local** y `03 — Augma Core` corre sobre **React + Vite**. En paralelo, la inspección visual a `390px` reveló un bug CSS real: cuando la lista de tecnologías salta de línea en móvil, queda un **punto medio huérfano (`· Tailwind CSS`)** al inicio de la segunda línea.

## What's Working

1. **Sistema de fichas de proyectos maduro y honesto**: Las tres placas `16:10` tienen el mismo peso visual y ritmo (`01` / `02` / `03`), etiquetas técnicas sobrias en monoespaciada (máximo 4 por proyecto, sin apariencia de botón), jerarquía primaria/secundaria uniforme, aviso único `Requiere iniciar sesión` junto a la acción principal de Vellura y copy transparente en *Augma Core* sobre datos simulados.
2. **Ingeniería de accesibilidad y estados de borde sólida**: 0 violaciones Axe WCAG 2.1 AA en ambos temas, foco visible de alto contraste, áreas táctiles ≥44px, soporte `prefers-reduced-motion`, salto `200%` de texto sin recortes y un flujo de copiado de correo con estado `copying`, fallback `execCommand` y mensaje recuperable en `role="alert"`.
3. **Encabezado compacto y estable en todos los anchos**: Resuelto el quiebre de `360px` en español; el monograma `FG`, la navegación y los conmutadores `ES/EN` y tema comparten una única fila limpia hasta `360px` y cambian intencionalmente a dos filas a `320px`.

## Priority Issues

### [F1 · P1] Desfase del stack declarado en Hero, metadata y Sobre mí frente a los 3 proyectos actuales
- **Dónde**: `src/locales/es.json` (líneas 4, 22, 74, 94) y `src/locales/en.json` (líneas 4, 22, 74, 94).
- **Qué pasa**: El Hero (*"React, Next.js, TypeScript y Supabase"*), la metadata, el cuerpo de Sobre mí (*"las consultas en Supabase"*) y el primer principio de trabajo (*"Consultas en Supabase y sesiones autenticadas..."* / *"Server-paginated Supabase queries..."*) siguen presentando a Supabase como eje único de datos. Sin embargo, el proyecto `01 — Nattitor Operations` —el único panel paginado— ahora funciona con **SQLite local**, y `03 — Augma Core` usa **React + Vite**; solo `02 — Vellura` utiliza Supabase.
- **Por qué importa**: Un tech lead o recruiter lee la promesa de Supabase en el Hero y dos segundos después encuentra SQLite en el proyecto líder y Vite en el tercero. Erosiona la credibilidad del copy y da sensación de actualización incompleta.
- **Cómo arreglarlo**: Alinear Hero, metadata, `about.body` y `about.principles[0]` con el stack real del portfolio: consultas paginadas en servidor (SQLite y Supabase), Next.js/React/Vite y TypeScript estricto.
- **Comando sugerido**: `/impeccable clarify`

### [F2 · P2] Punto medio huérfano (`·`) al envolver la lista de tecnologías en móvil (`320–390px`)
- **Dónde**: `src/app/globals.css` (`.project-technologies li + li::before`) y `src/components/ui/ProjectCard.tsx`; observado en `critique-390-dark-es.png`.
- **Qué pasa**: En móvil (`390px`), el 4.º ítem salta a una segunda línea arrastrando el pseudo-elemento `::before`, dejando `· Tailwind CSS` (en *Nattitor Operations* y *Vellura*) y `· JavaScript` (en *Augma Core* a `320px`) con un punto colgando al margen izquierdo.
- **Por qué importa**: Rompe la alineación izquierda editorial justo donde el ojo escanea el stack de cada proyecto en pantallas pequeñas.
- **Cómo arreglarlo**: Eliminar el punto colgante al inicio de línea (por ejemplo, recortando el `margin-inline-start` negativo con `overflow: hidden` en un contenedor interno, o sustituyendo el `::before` por espaciado/separador que no quede huérfano en saltos de línea).
- **Comando sugerido**: `/impeccable polish`

### [F3 · P2] La regla divisoria del Hero sigue pareciendo una barra de progreso detenida al 32%
- **Dónde**: `src/components/layout/Hero.tsx` (líneas 47–54) y `src/app/globals.css` (`.hero-divider-accent`, `.hero-meridian-tick`).
- **Qué pasa**: El segmento azul de `2px` al 32% sobre la pista gris rematado por un tick vertical dorado se lee como un indicador de carga o avance incompleto en los cuatro viewports inspeccionados.
- **Por qué importa**: Confunde una metáfora astronómica decorativa con feedback de estado del sistema (H1/H2).
- **Cómo arreglarlo**: Sustituir el relleno parcial del 32% por una línea continua de `1px` con marcas equidistantes sutiles o un único eje de meridiano alineado junto al `LyraMark`, sin barra de relleno proporcional.
- **Comando sugerido**: `/impeccable distill`

### [F4 · P2] Diferenciación tonal muy sutil entre los tres actos en modo oscuro
- **Dónde**: `src/app/globals.css` (`html[data-theme="dark"]`: `--bg-canvas: #0e111f`, `--bg-band-alt: #15192b`, `--bg-closing: #090b15`); observado en `critique-1440-dark-en.png` y `critique-390-dark-es.png`.
- **Qué pasa**: El salto entre el Acto 1 (`#0e111f`) y el Acto 2 (`#15192b`) apenas supera un ~5% de luminancia, por lo que la transición a *Sobre mí* casi se funde en un mismo fondo oscuro, perdiendo la claridad estructural que sí destaca en modo claro.
- **Por qué importa**: Debilita el ritmo editorial de tres actos para visitantes que llegan en modo oscuro del sistema.
- **Cómo arreglarlo**: Elevar ligeramente la superficie del Acto 2 oscuro (p. ej. `#181d33`) con una hairline superior/inferior algo más definida y conservar el cierre nocturno más profundo (`#080a13`).
- **Comando sugerido**: `/impeccable colorize`

### [F5 · P2] Repetición de copy entre el Hero y la sección Sobre mí
- **Dónde**: `src/locales/es.json` (líneas 22–23 vs. 73 y 79), `src/locales/en.json` (líneas 22–23 vs. 73 y 79), `src/components/ui/bento/BioCard.tsx`.
- **Qué pasa**: `about.lead` repite casi la misma idea que el cierre del Hero (*"arquitectura de datos + detalle de interfaz"*), y el primer ítem de `facts` vuelve a listar `Merlo, Buenos Aires (UTC−3)` que ya figura bajo el `<h1>`.
- **Por qué importa**: Desaprovecha el segundo bloque narrativo del portfolio: en vez de aportar cómo colaborás o qué problemas resolvés en equipo, vuelve a decir lo mismo con otras palabras.
- **Cómo arreglarlo**: Reescribir `about.lead` hacia criterio de producto/colaboración remota y cambiar la primera fila de `facts` a `"Solapamiento horario"` (`"UTC−3 · jornada completa con EE. UU. Este y mañanas de Europa"`).
- **Comando sugerido**: `/impeccable clarify`

## Persona Red Flags

- **Jordan (Primer visitante escéptico — 5s test)**: Entiende rápido quién sos y qué hacés, pero en el segundo 4 duda qué significa la barra azul al 32% bajo el Hero (`F3`) y al bajar al Proyecto `01` nota el choque entre *"Supabase"* en el Hero y *"SQLite"* en la tarjeta (`F1`).
- **Casey (Usuario móvil distraído — `390px`)**: Escanea bien los 3 proyectos y sus botones grandes `≥44px`, pero la segunda línea `· Tailwind CSS` con punto inicial huérfano (`F2`) y la franja vacía entre *Enviar correo* y *Perfiles* (`F9`) le restan pulido visual.
- **Riley (Auditor técnico / estrés)**: Valora el aviso único `Requiere iniciar sesión` en Vellura, la honestidad de Augma Core y el fallback del portapapeles; detecta enseguida el desfase de *Supabase* en `principles[0]` (`F1`) y la ausencia de `lang` en términos bilingües para lectores de pantalla (`F7`).
- **Elena (Tech Lead / Hiring Manager remota en inglés — persona derivada de `PRODUCT.md`)**: Valora ver código abierto + demos reales + solapamiento horario `UTC−3` en inglés impecable; querría confirmación inmediata de si trabajás indistintamente con SQL local/relacional, Supabase y frontends Vite sin contradicciones entre el resumen inicial y las pruebas (`F1`, `F5`).

## Minor Observations

- **[F6 · P3] Quiebre del footer a `768px`** (`src/components/layout/Footer.tsx`, `critique-768-light-es.png`): En tablet vertical, `.footer-copy` baja el colofón `α Lyrae` a una segunda línea mientras `Volver al inicio ↑` también se parte en dos líneas (`Volver al` / `inicio`). Añadir `white-space: nowrap; flex-shrink: 0` en `.footer-top-link`.
- **[F7 · P3] Partes en segundo idioma sin atributo `lang`** (`src/locales/es.json`, `src/locales/en.json`, `BioCard.tsx`): `Footer.tsx` marca `lang="en"` en el colofón, pero `English (lectura y comunicación escrita técnica)` y títulos mixtos no tienen marcado de idioma por segmento (WCAG 3.1.2).
- **[F8 · P3] Trazo tenue en `LyraMark`** (`src/components/ui/LyraMark.tsx:10`, `critique-1440-dark-en.png`): Con `strokeWidth="2.5"` sobre `viewBox="38 36 122 116"` escalado a `42×40px`, las líneas de la constelación se perciben muy débiles en modo oscuro; subir a `strokeWidth="3.2"` o usar `vectorEffect="non-scaling-stroke"`.
- **[F9 · P3] Espacio vertical amplio entre Contacto y Perfiles en móvil** (`src/components/ui/bento/CopyEmailCard.tsx:39`, `critique-390-dark-es.png`): La altura reservada de `.contact-status` más el `gap` de `.contact-layout` crea un aire algo excesivo en `< 768px`.
- **[F10 · P3] Deuda de nombres internos (`bento/`)** (`src/components/sections/BentoSection.tsx`, `src/components/ui/bento/*`): Ninguno de esos módulos renderiza una grilla bento (`TechStack.tsx` renderiza los principios de *Cómo trabajo*). Conviene renombrarlos en un refactor separado.

## Questions to Consider

1. **Luminosidad de la placa de Augma Core en modo oscuro**: El azul oficial `#47a6ff` con logo `#060b14` cumple exactamente tu especificación y le da a *03 — Augma Core* una presencia inmediata; en modo oscuro (`#0e111f`) atrae más la mirada que las capturas `01` y `02`. ¿Querés mantener ese protagonismo vibrante tal cual, o preferís evaluar un marco sutil interior o un tono apenas menos saturado únicamente en `dark`?
2. **¿Sumar acceso directo a CV en PDF?** En *Sobre mí* o *Contacto*, varios recruiters técnicos buscan un enlace descargable junto a GitHub y LinkedIn; solo vale la pena si ya mantenés un CV actualizado sin fricción.

## All Findings

| ID | P | H | Dónde | Qué | Cómo arreglarlo |
| --- | --- | --- | --- | --- | --- |
| F1 | P1 | H2, H4, H6 | `src/locales/{es,en}.json` (Hero, metadata, About, principles[0]) | Copy sigue anclado en Supabase mientras `01 Operations` usa SQLite y `03 Augma` usa Vite | Alinear Hero, metadata y Sobre mí con el stack real (Next.js, React, Vite, TypeScript, SQLite y Supabase) |
| F2 | P2 | H4, H8 | `src/app/globals.css` (`.project-technologies li + li::before`) | Punto medio huérfano (`· Tailwind CSS`) al inicio de la 2.ª línea en `320–390px` | Evitar separador colgante en salto de línea (clip con margen negativo o layout sin `::before` al principio de fila) |
| F3 | P2 | H1, H2 | `src/components/layout/Hero.tsx:47-54`, `globals.css` | Regla divisoria azul al 32% con tick dorado parece barra de progreso incompleta | Cambiar a regla fina continua con marcas astronómicas/meridiano sin relleno porcentual |
| F4 | P2 | H8 | `src/app/globals.css` (`html[data-theme="dark"]`) | Diferencia tonal muy baja (~5%) entre Acto 1 (`#0e111f`) y Acto 2 (`#15192b`) en oscuro | Elevar sutilmente `--bg-band-alt` en oscuro (p. ej. `#181d33`) y reforzar divisoria de sección |
| F5 | P2 | H8 | `src/locales/{es,en}.json` (`about.lead`, `about.facts[0]`) | `about.lead` repite el cierre del Hero y `facts[0]` repite la ubicación | Diferenciar `about.lead` hacia criterio/colaboración y enfocar `facts[0]` en solapamiento horario |
| F6 | P3 | H4, H8 | `src/components/layout/Footer.tsx`, `globals.css` | A `768px`, `Volver al inicio` se parte en dos líneas y el colofón cae abajo | Añadir `white-space: nowrap; flex-shrink: 0` en `.footer-top-link` y ajustar `gap` tablet |
| F7 | P3 | H4, H6 | `src/locales/{es,en}.json`, `BioCard.tsx` | Faltan atributos `lang` en fragmentos de otro idioma (WCAG 3.1.2) | Envolver términos en idioma secundario con `lang="en"` / `lang="es"` |
| F8 | P3 | H8 | `src/components/ui/LyraMark.tsx:10` | Líneas de la constelación muy tenues a `42×40px` en modo oscuro | Subir `strokeWidth` a `3.2` o aplicar `vectorEffect="non-scaling-stroke"` |
| F9 | P3 | H8 | `src/components/ui/bento/CopyEmailCard.tsx:39`, `globals.css` | Brecha vertical amplia entre acciones de correo y `Perfiles` en `390px` | Reducir `gap` móvil de `.contact-layout` preservando la reserva anti-CLS de `.contact-status` |
| F10 | P3 | H4 | `src/components/sections/BentoSection.tsx`, `src/components/ui/bento/*` | Nombres internos obsoletos (`BentoSection`, `TechStack` renderizando principios) | Renombrar módulos en refactor dedicado sin cambios visuales |

## Since Last Run (Baseline `23/32` → Actual `27/32`)

- **Resueltos (fixed)**:
  - Jerarquía inconsistente de botones en Proyectos (`P1` previo) → **fixed** (primario sólido + secundario outline en los 3 proyectos; aviso de login único y subordinado en Vellura).
  - Indicador `Demo ↗` superpuesto sobre la captura del dashboard (`P1` previo) → **fixed** (reubicado en barra inferior matte `#131525` debajo del marco `16:10`).
  - Desborde del encabezado a `360px` en español y subrayado flotante en `FG` (`P1` previo) → **fixed** (una fila limpia desde `360px` y 2 filas intencionales en `320px`).
  - Resplandor/halo del logo SVG antiguo de Vellura → **fixed** (sustituido por captura real 2× del rediseño editorial).
- **Siguen abiertos (still open)**:
  - Regla del Hero como barra al 32% (`F3`, `P2`).
  - Baja separación tonal entre bandas en modo oscuro (`F4`, `P2`).
  - Repetición de copy entre Hero y Sobre mí (`F5`, `P2`).
  - Deuda de nombres internos `bento/` (`F10`, `P3`).
- **Nuevos hallazgos tras actualizar los 3 proyectos (new)**:
  - Desfase de copy sobre Supabase en Hero/Sobre mí frente a SQLite (`01`) y Vite (`03`) (`F1`, `P1`).
  - Punto medio huérfano (`·`) en el salto de línea móvil de tecnologías (`F2`, `P2`).
  - Quiebre de `Volver al inicio` en tablet `768px` (`F6`, `P3`), `lang` en partes bilingües (`F7`, `P3`), trazo de `LyraMark` (`F8`, `P3`) y espaciado móvil de Contacto (`F9`, `P3`).
