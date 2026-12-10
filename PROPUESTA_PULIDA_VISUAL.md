# Propuesta de pulida visual — sitio de Victoria Merling

Fecha: 10 de diciembre de 2026 · Rama: `auditoria-pulida-visual` (sin push ni despliegue)

Alcance: las 14 páginas de `yogui_site/` (inicio, servicios y sus 9 fichas, tienda, recursos, bitácora), revisadas en el navegador en escritorio (800 px de ancho de panel) y móvil (375 px), más una revisión estática automática de enlaces, metadatos, imágenes y variables CSS.

Estado al cierre: las 14 páginas cargan sin errores de consola, sin recursos 404, sin enlaces internos rotos y sin desbordamiento horizontal en móvil.

Lo que **no** se probó: el pago con Wompi de punta a punta (necesita el backend y llaves), el envío del formulario de pedido, los 13 videos de YouTube incrustados uno por uno, y navegadores distintos a Chromium.

---

## A. Hallazgos de la auditoría, por prioridad

### Prioridad 1 — riesgos (decidir antes de publicar)

| # | Hallazgo | Dónde | Estado |
|---|----------|-------|--------|
| 1 | **Oferta pública de psilocibina con precios** (sesión de macrodosis $800.000, programa con "25 cápsulas de microdosis" $1.500.000, Psiloyoga $400.000). Es el mayor riesgo legal del sitio; ver sección D.5. | `servicios/psilocibina.html`, `servicios/psiloyoga.html`, inicio | Pendiente de decisión |
| 2 | **Libros completos en PDF con derechos vigentes** servidos desde el sitio (*El Poder del Ahora*, *El hombre en busca de sentido*, *Un Curso de Milagros*, entre otros; 42 MB). | `recursos/index.html`, `assets/books/` | Pendiente de decisión |
| 3 | **El pago con Wompi no puede funcionar en producción**: el front llama a `http://localhost:3000`. Solo funciona en el computador donde corre el backend. | `script.js` (`WOMPI_BACKEND_URL`) | Pendiente |
| 4 | **Afirmaciones de salud** en productos y servicios ("aumenta la disponibilidad de energía celular hasta un 25%", "tratamiento de las adicciones y el trauma", "reduce migrañas"). | `tienda/index.html` (modales), fichas de servicio | Pendiente de revisión de textos |
| 5 | El formulario de pedido envía datos personales (nombre, teléfono, dirección) a un tercero (formsubmit.co) hacia un correo personal que queda visible en el código, y no hay política de tratamiento de datos. | `tienda/index.html` | Pendiente |
| 6 | Testimonios de sesiones con psilocibina con nombres y un apellido de familia. Requieren autorización escrita de cada persona. | inicio, "Voces del Camino" | Pendiente de confirmar |

### Prioridad 2 — errores visibles (corregidos)

| # | Hallazgo | Dónde |
|---|----------|-------|
| 7 | Dos enlaces rotos a `../reserva/index.html` (la carpeta no existe). | `servicios/index.html` |
| 8 | Un `\n` literal impreso en pantalla y la errata "énfoque". | `servicios/index.html`, `servicios/empresa.html` |
| 9 | Tres páginas huérfanas (Reiki, Sonoterapia, Meditación): nadie las enlazaba; dos sin imagen de cabecera y con su subtítulo oculto por una regla CSS (`.rainbow-text { display: none }`). | `servicios/` |
| 10 | Sección de equipo escondida tras un botón, con un integrante llamado literalmente "Nombre del Terapeuta" y texto casi ilegible (contraste aproximado 3:1). | inicio |
| 11 | Desbordamiento horizontal en móvil: foto de perfil (380 px fijos), pestañas de Recursos y toda la página de Empresa (hasta 686 px en una pantalla de 375). | inicio, recursos, empresa |
| 12 | Título de la cabecera cortado en "Medicina ancestral y neurobienestar" y en "Bienestar corporativo". | fichas de servicio |
| 13 | Modales de la tienda con títulos color crema sobre fondo blanco (ilegibles) y tapados por la barra de navegación. | tienda |
| 14 | Textos con tildes rotas ("SesiÃ³n", "Â¡Pago Exitoso!") en los mensajes de pago. | `script.js` |
| 15 | Pie de página con "© 2024" en dos páginas y "© 2026" en el resto; pies distintos entre páginas. | sonoterapia, meditación |
| 16 | Modales ocultos e inalcanzables con **testimonios sin respaldo** ("Ana M.", "Carlos R.") y **precios contradictorios** (psilocibina a $200.000 frente a $800.000 en la ficha; yoga "3 clases $150.000" que no aparece en ningún otro lugar). | inicio, `servicios/index.html` |

### Prioridad 3 — rendimiento

| # | Hallazgo | Estado |
|---|----------|--------|
| 17 | **26,9 MB de imágenes en uso.** El pie de todas las páginas cargaba una foto de 6,4 MB; un producto de la tienda, 7,5 MB; íconos de 90 px pesaban hasta 523 KB. | Corregido: 1,5 MB en total (WebP) |
| 18 | Fondo fijo (`background-attachment: fixed`) en móvil: causa saltos en iOS y repintados costosos. | Corregido (solo escritorio) |
| 19 | 13 `iframe` de YouTube cargan de una vez en Recursos (cada uno descarga cerca de 1 MB de scripts). | Propuesto (C.6) |
| 20 | Se usaba Montserrat en peso 600 sin cargarlo: el navegador lo simulaba (negrita falsa). | Corregido |
| 21 | El repositorio pesa 90 MB: 42 MB de PDF y cerca de 47 MB de imágenes que ya no usa ninguna página. | Listado en B.4, no borrado |

### Prioridad 4 — SEO y accesibilidad

| # | Hallazgo | Estado |
|---|----------|--------|
| 22 | 10 de 14 páginas sin `meta description`; ninguna con Open Graph ni favicon. | Corregido |
| 23 | Título de inicio "Espacio Sagrado \| …" no menciona a Victoria Merling; `servicios/` y `tienda/` sin `<h1>`. | Corregido |
| 24 | 4 variables CSS usadas sin definir (`--text-light`, `--text-dark`, `--accent-light`, `--bg-darker`): botones y bordes caían a valores por defecto. | Corregido |
| 25 | Menú móvil era un `<div>` (no enfocable con teclado); las tarjetas de servicio navegaban con `onclick` sobre un `<div>` con un `<button>` sin destino. | Corregido |
| 26 | Enlaces externos con `target="_blank"` sin `rel="noopener"` (entre 4 y 9 por página). | Corregido |
| 27 | Textos alternativos en inglés ("Mushroom Icon"). | Corregido |
| 28 | Saltos de jerarquía `h1 → h3` en 8 páginas. | Pendiente (C.7) |
| 29 | Sin `canonical`, `sitemap.xml`, `robots.txt` ni datos estructurados. Requieren el dominio definitivo. | Pendiente |
| 30 | Entre 2 y 23 estilos en línea por página y un bloque `<style>` propio en 11 páginas, con el mismo CSS copiado (cabecera, botón de WhatsApp). | Propuesto (C.7) |

---

## B. Lo que quedó corregido en esta rama

### B.1 Sección de equipo (inicio)

| Antes | Después |
|-------|---------|
| Oculta tras el botón "Ver equipo". | Siempre visible. |
| Lista plana de texto, sin fotos. | Tres tarjetas con el mismo lenguaje de las tarjetas de servicio: fondo translúcido, borde dorado tenue, avatar circular con doble aro. |
| "Nombre del Terapeuta" publicado como si fuera una persona. | Tarjeta marcador de borde punteado ("Próximamente · Perfil en preparación"), identificada en el código con `data-pendiente="perfil-terapeuta"` y un comentario. |
| Victoria no aparecía en su propio equipo. | Primera tarjeta, con su foto y un resumen tomado de "¿Quién soy?". |
| Biografía en gris al 45% de opacidad. | Texto `#cfcabb` sobre la tarjeta (contraste superior a 9:1). |

Jose Arbelaez conserva el cargo y la biografía que ya estaban en el repo; su avatar muestra las iniciales hasta tener foto. No se inventó ningún dato.

### B.2 Otras secciones incompletas

- **Reiki, Sonoterapia y Meditación**: ahora se llega a ellas desde un bloque nuevo "Terapias complementarias" en `servicios/index.html`. Reiki y Meditación recibieron imagen de cabecera (fondos que ya estaban en el repo), su subtítulo volvió a verse y cada una tiene enlace de regreso a servicios. Siguen sin precio ni duración porque ese dato no existe en el repo (marcado con un comentario `PENDIENTE` en cada archivo).
- **Bitácora**: las cuatro entradas muestran un emoji donde iría la foto; ahora llevan la etiqueta discreta "Foto pendiente". El texto de las entradas no se tocó (ver E.4).
- **Modales muertos**: se retiraron de `index.html` y `servicios/index.html` los modales que ningún botón abría (hallazgo 16). El contenido sigue en el historial de git (commit `5a9acda`).

### B.3 Cambios transversales (las 14 páginas)

- Imágenes en uso convertidas a WebP y redimensionadas (fondos a 1920 px, retratos y productos a 1000 px, íconos a 256 px). Los originales **no se borraron**.
- `meta description`, Open Graph, `theme-color`, favicon (`favicon.svg`) e imagen para compartir (`assets/images/og-cover.jpg`).
- Pie de página único: redes, enlaces a las secciones, contacto por WhatsApp y un aviso corto ("servicios de carácter holístico y complementario…"), redactado a partir del aviso que ya tenía la ficha de psilocibina.
- Navegación: el nombre lleva al inicio, la sección actual queda marcada, el menú móvil es un botón real con `aria-expanded`, hay enlace "Saltar al contenido" y foco visible para teclado.
- Los modales se cierran con Escape y respetan `prefers-reduced-motion`.
- CSS: variables faltantes definidas, comentarios con tildes rotas reparados y un bloque nuevo al final de `styles.css` ("PULIDA VISUAL — diciembre 2026") con todo lo añadido.

### B.4 Archivos: borrados y sobrantes

**Borrados (2)**: `temp_accordion.css` y `temp_accordion.js`. Ninguna página los cargaba y su contenido ya está duplicado en `styles.css` y `script.js`.

**Añadidos fuera del sitio**: `.claude/launch.json` (configuración para previsualizar el sitio en local; no afecta al sitio).

**Sobrantes que NO borré** (recomiendo borrarlos tras revisarlos):

- `fix_ui_texts.js`: script de un solo uso que ya se ejecutó.
- `server.ps1`: servidor local que no envía tipos MIME.
- Originales reemplazados por WebP (26,9 MB): `hero_background.jpg`, `cordyceps.jpg`, `lion_mane.jpg`, `vichoodie.jpg`, `victoria_hero.png`, los fondos `*_bg.png` y los íconos `*_icon*.png` en uso. Conviene guardar las fotos originales fuera del repo.
- Imágenes que ninguna página usa (unos 20 MB): `empresa_new_bg.png` (6,1 MB), `victoria_hoodie.jpg` y `_DSC1430 LOW.jpg` (idénticas, 2,6 MB cada una), `_DSC1433 LOW.jpg`, cuatro capturas de pantalla (`*_page_17702….png`, `homepage_initial_….png`), `gemini_logo.png`, `andino_logo.png`, versiones viejas de íconos (`*_icon.png`, `*_icon.svg`, `meditation_icon_v2/v3/v4.png`, `recursos_icon_v3.png`), `empresa_bg_new.png`, `empresa_hero_mindfulness.png`, `holistic_background.png`, `kundalini_service.jpg`, `psilocybin_ceremony.jpg`, `victoria_profile.jpg`, `unnamed.png`, `unnamed (3).jpg`.
- PDF que ninguna página enlaza: `Coran.pdf`, `biblia-reina-valera-1960.pdf`, `ElJapJi.pdf`.
- `Diseñooooo/AKASHA/` (13 PNG, 21 MB): material de diseño que el sitio no usa. Conviene moverlo fuera del repo o renombrar la carpeta.

---

## C. Propuesta visual

> **Estado (10 de diciembre de 2026): la sección C quedó aplicada en la rama `auditoria-pulida-visual`**, salvo lo que depende de contenido o de una decisión tuya. Lo que sigue se conserva como registro de la propuesta; las columnas "Hoy" y "Antes" describen el sitio previo.
>
> **Aplicado**
> - `styles.css` reescrito desde cero: de 2.552 a unas 1.370 líneas, 12 secciones comentadas, un solo juego de variables (`--bg`, `--surface`, `--text`, `--text-soft`, `--accent`, `--gold-line`, escala `--fs-*`, `--radius`, `--space-section`, `--container`). Las variables antiguas (`--primary-color`, `--dark-bg`, `--text-muted`, arcoíris…) ya no existen.
> - Las 14 páginas quedaron sin bloques `<style>` y sin estilos en línea (antes: 11 páginas con bloques propios).
> - Componentes únicos: una tarjeta base `.card` con modificadores (`--service`, `--panel`, `--person`, `--quote`, `--media`, `--product`, `--resource`, `--link`); tres botones (`.btn--primary`, `.btn--secondary`, `.btn--text`); una cabecera `.page-hero` con un modificador por página; `.chip` para filtros y pestañas; modales en vidrio oscuro.
> - C.1: títulos en tipo oración ("Reiki", "Psiloyoga", "Bienestar Corporativo"…); escala tipográfica única.
> - C.2: fondo unificado en `#1a1a18`, texto secundario `#c9c4b6`, botón de WhatsApp en contorno salvia con el ícono en verde, velo arcoíris de la portada eliminado.
> - C.3: contenedor de 1100 px, separación de secciones y radio de 16 px únicos.
> - C.6: portada con "Ver servicios" y "Escríbeme"; testimonios con extracto y "Leer completo"; títulos de servicio en una línea; los 13 `iframe` de YouTube son ahora miniaturas que cargan el reproductor al hacer clic (dominio `youtube-nocookie.com`); la barra de navegación se vuelve opaca al desplazarse.
> - C.7: jerarquía `h1 → h2 → h3` correcta en las 14 páginas. `script.js` reorganizado: Bitácora ya no trae su propio script y usa el común; el resultado del pago se construye con nodos de texto en vez de HTML.
> - **Eliminado (anotado):** el modal `#modal-pedido` de `tienda/index.html`. Ningún botón lo abría; contenía un formulario hacia formsubmit.co con un correo personal y el texto "cuenta Bancolombia XXXX". Se recupera con `git show 01f23b6:yogui_site/tienda/index.html`.
>
> **Ajustes posteriores (misma fecha)**
> - Traídos de la rama `migracion/2026-09-30` (commit `b15244b`), que esta rama no incluía: las dos cuentas de Instagram (`victoria_merling` profesional y `VicoMerling` personal) en navegación y pie, el fondo de "El jardín de las delicias" en Voces del Camino, y los textos "Niños Santos" / "medicina sagrada", el subtítulo "Uniendo caminos y corazones" y la cita de Psiloyoga.
> - Imágenes WebP regeneradas a calidad 86–92 (total 4 MB; antes 1,5 MB muy comprimidos).
> - Inicio: la portada queda sin botones; "Ver servicios" y "Escríbeme" aparecen fijos y pequeños abajo a la derecha al empezar a desplazarse.
> - Equipo: se quitó la tarjeta de Jose Arbelaez; queda un marcador "-" sin descripción. Foto de "¿Quién soy?" y avatar de Victoria cambiados por otras dos fotos de la misma sesión (`victoria_retrato.webp`, `victoria_sonrisa.webp`).
>
> **Sigue pendiente**
> - C.5 (fotografías reales, íconos de Reiki/Sonoterapia/Meditación, fotos de Bitácora): depende de material tuyo.
> - C.4, plantilla fija de ficha: las fichas comparten componentes, pero no reordené su contenido ni añadí precios que no existen (Reiki, Sonoterapia y Meditación siguen sin precio ni duración).
> - C.6 Tienda (enlaces de pago de Wompi en vez del backend en `localhost:3000`) y Bitácora (galería o blog): son decisiones tuyas.
> - C.7.4 (generador estático): no aplicado; la navegación y el pie siguen copiados en 14 archivos.
> - No probado: pago real con Wompi, reproducción de cada video, navegadores que no sean Chromium.

El sitio ya tiene una identidad reconocible: fondo casi negro, texto crema, verde salvia, serif Cormorant para títulos, tarjetas translúcidas con borde dorado. La propuesta no la cambia: la **ordena**, porque hoy cada página la interpreta a su manera.

### C.1 Tipografía

| Rol | Hoy | Propuesta |
|-----|-----|-----------|
| Títulos | Cormorant Garamond 600, a veces en mayúsculas y a veces no (h1 "REIKI" frente a "Sonoterapia"). | Cormorant Garamond 600 en tipo oración en todo el sitio. Mayúsculas solo para etiquetas pequeñas. |
| Texto | Montserrat 300/400, entre 0,82 y 1,3 rem según la sección. | Montserrat 400 para lectura (300 solo en textos grandes de más de 1,1 rem: el peso fino sobre fondo oscuro cansa). |
| Etiquetas | Varias soluciones. | Montserrat 500, 0,78 rem, mayúsculas, espaciado 0,12 em, color salvia claro (ya aplicado en Equipo). |

Escala única: 0,8 / 0,95 / 1,05 / 1,35 / 1,9 / 2,5 / 4 rem, con `clamp()` en los títulos. Hoy hay más de 25 tamaños distintos.

### C.2 Color

| Variable | Valor | Uso |
|----------|-------|-----|
| `--dark-bg` | `#1a1a18` | Fondo general |
| `--darker-bg` | `#0d0d0c` | Pie, bandas profundas |
| `--primary-color` | `#f0e6d2` | Títulos y texto principal |
| `--text-muted` | `#b0b0b0` → propongo `#c9c4b6` | Texto secundario, más cálido y con mejor contraste |
| `--accent-color` | `#8f9779` | Bordes, estados activos (no para texto pequeño: contraste de 5,6:1) |
| `--accent-light` | `#a9b193` (nuevo) | Texto de acento y foco |
| `--gold-line` | `rgba(212,175,55,.2)` (nuevo) | Borde de tarjetas |

Tres ajustes concretos:

1. Las secciones "¿Quién soy?", "Voces" y "Equipo" usan `#121212`, un gris frío distinto del `#1a1a18` cálido del resto. Unificar en `--dark-bg`.
2. El verde WhatsApp `#25D366` como botón principal de cada ficha rompe la paleta. Propongo un botón de contorno salvia con el ícono de WhatsApp, y dejar el verde solo en el ícono.
3. Eliminar las variables de arcoíris (`--rainbow-gradient`, `--rainbow-overlay`): quedaron de una versión anterior y el velo que aplican sobre la foto de portada la ensucia.

### C.3 Espaciado

- Separación vertical entre secciones: `clamp(3.5rem, 8vw, 6rem)` (ya creada como `--space-section`, aplicada en Equipo). Hoy varía entre 4 y 6 rem sin criterio.
- Margen lateral: 10% en escritorio y 5–6% en móvil. Propongo un contenedor de 1100 px de ancho máximo con 1,25 rem de margen mínimo.
- Radio de tarjeta: 16 px en todas (hoy conviven 8, 12, 15, 16, 20 y 24 px).

### C.4 Componentes

| Componente | Antes | Después / propuesta |
|------------|-------|---------------------|
| Tarjeta | 5 variantes (`package-card`, `corporate-card`, `product-card`, `memoria-card`, `therapy-card-vertical`). | Una sola base con modificadores. Equipo y Terapias complementarias ya la siguen. |
| Botón | 6 clases (`btn-primary`, `btn-outline`, `wompi-btn`, `btn-small`, `whatsapp-btn`, `team-expand-btn`); `wompi-btn` se usa para botones que nada tienen que ver con Wompi. | Tres: primario (relleno crema), secundario (contorno salvia) y de texto. Renombrar `wompi-btn`. |
| Cabecera de ficha | Copiada en el `<style>` de cada una de las 11 páginas. | Una clase en `styles.css` con la imagen como variable (`style="--hero: url(…)"`). |
| Ficha de servicio | Cada una con estructura distinta; el precio aparece arriba, en medio o al final. | Plantilla fija: cabecera → qué es → qué incluye → inversión y duración → aviso → botón de contacto. |
| Pie | Distinto en cada página. | Unificado (hecho). |
| Modales de tienda | Blancos, sobre un sitio oscuro. | Pasarlos al mismo vidrio oscuro de las tarjetas. |

### C.5 Imágenes

- **Hay una sola fotografía real de Victoria** en uso, además de la portada. Todo lo demás son fondos generados. Una sesión de 15 a 20 fotos reales (Victoria guiando, el espacio, los instrumentos de sonoterapia, manos, detalles) es el cambio que más subiría la percepción de confianza del sitio.
- Íconos de servicios: son dibujos de línea sobre círculo blanco, coherentes entre sí. Mantener. Faltan íconos para Reiki, Sonoterapia y Meditación en el mismo estilo.
- Bitácora: una foto por entrada, 1200 × 800 px, en WebP.
- Formato: WebP a 1920 px máximo para fondos; nada por encima de 250 KB.
- `kundalini_yoga.webp` quedó en 452 KB (la ilustración tiene mucho detalle); se puede bajar más con menos calidad o menor tamaño.

### C.6 Página por página

- **Inicio**: la portada no tiene llamada a la acción. Propongo dos botones bajo el lema: "Ver servicios" y "Escríbeme". Los testimonios son muy largos (hasta 200 palabras): mostrar un extracto de 2 o 3 frases con "leer completo".
- **Servicios**: las seis tarjetas usan títulos partidos en dos líneas ("Sesión con / Psilocibina"), lo que deja "Terapia" como título de dos servicios distintos. Propongo el nombre completo en una línea.
- **Tienda**: con dos productos no hace falta el modal intermedio de datos; los enlaces de pago de Wompi resuelven sin backend (ver D.4).
- **Recursos**: sustituir los 13 `iframe` por miniaturas que cargan el video al hacer clic.
- **Bitácora**: hoy son tarjetas sin página de detalle. Decidir si será galería (basta con fotos) o blog (necesita una página por entrada).

### C.7 Deuda técnica

1. Mover a `styles.css` los bloques `<style>` repetidos en 11 páginas y los estilos en línea.
2. Depurar `styles.css`: `footer` está definido 3 veces, `.profile-img` 2, `.service-logo img` 4, con 96 `!important` para pisarse entre sí. Hay reglas de componentes que ya no existen (`.split`, `.yoga-option`, `.team-accordion`, `.rainbow-text`).
3. Corregir la jerarquía de títulos (`h1 → h2 → h3`) en las fichas.
4. La navegación y el pie están copiados en 14 archivos. Un generador estático sencillo (Eleventy o Astro) evitaría que vuelvan a divergir; para un sitio de este tamaño es opcional.

---

## D. Consideraciones

### D.1 Contenido

- El sitio no dice **dónde** se prestan los servicios (solo "Bogotá" en una descripción), ni horarios, ni cómo es el proceso de reserva. Añadir una sección corta de "Cómo agendar".
- Coherencia de voz: algunas páginas hablan en primera persona ("te guío"), otras en plural ("te obsequiamos"). Elegir una.
- Erratas vistas y no corregidas (son textos de Victoria): "conciente" y "somatica" en la cabecera de psilocibina; "sonó terapia" en la misma página; "mas" sin tilde en un testimonio.
- La biografía de Jose dice "certificado en la tradición de Yogi Bhajan". El propio repo traía (en un modal que nadie abría) una nota donde el sitio se desmarca de esa figura. Conviene decidir una postura y aplicarla en todo el sitio.
- El texto "enfoque médico-científico" en Servicios y Empresa es una afirmación fuerte para servicios que el pie declara holísticos y complementarios. Sugiero "enfoque de bienestar basado en evidencia" o retirarlo.

### D.2 SEO

- Hecho: títulos, descripciones, Open Graph, un `h1` por página, textos alternativos.
- Con el dominio definido: `canonical`, URL absoluta en `og:image`, `sitemap.xml`, `robots.txt`, alta en Google Search Console.
- Perfil de Empresa en Google (gratuito): para búsquedas locales como "kundalini yoga Bogotá" pesa más que cualquier ajuste del sitio.
- Datos estructurados `LocalBusiness` con dirección o zona, teléfono y horarios (necesitan los datos de la sección E).
- Las URL `sesion-unica.html` (Terapia holística) y `yoga.html` (que se titula "Sesión Vibración") no coinciden con su contenido.

### D.3 Rendimiento

- Peso de imágenes de la página de inicio: de unos 12 MB a unos 0,4 MB.
- Pendiente: carga diferida de YouTube (C.6) y servir las fuentes desde el propio sitio (ahorra una conexión a Google y evita transferir la IP del visitante a un tercero).

### D.4 Hospedaje

- El sitio es estático: **Cloudflare Pages, Netlify o GitHub Pages** lo alojan gratis con HTTPS y despliegue automático desde el repo. Hay que indicar `yogui_site/` como carpeta de publicación.
- El backend de Wompi (`yogui_site/backend/`, Node) **no** puede ir en un alojamiento estático. Opciones:
  1. **Enlaces de pago de Wompi** creados desde el panel de comercio: sin backend ni llaves en servidor. Para dos productos de precio fijo es lo más simple y lo que recomiendo.
  2. Desplegar el backend en Render, Railway o similar, y cambiar `WOMPI_BACKEND_URL`. Implica mantener un servidor y configurar el webhook.
- Sacar `backend/` de la carpeta que se publica: hoy quedaría servido como archivos estáticos (el `.env` está ignorado por git, pero el código quedaría público).
- Los PDF y los originales pesados no deben ir al alojamiento (GitHub Pages limita el sitio a 1 GB y rechaza archivos de más de 100 MB; hay un PDF de 16 MB).

### D.5 Aspectos legales

No soy abogado y esto no reemplaza una asesoría; son los puntos que un abogado en Colombia debería revisar antes de publicar.

1. **Psilocibina.** Es una sustancia fiscalizada en Colombia (Lista I del Convenio de 1971; Ley 30 de 1986 y la normativa de sustancias sometidas a fiscalización). La jurisprudencia sobre dosis personal ampara el porte para consumo propio, no el suministro ni la venta. El sitio ofrece públicamente, con precio, ceremonias con hongos y un programa que incluye la entrega de "25 cápsulas de microdosis". Publicado con nombre, teléfono y fotografía, esto expone a Victoria personalmente. Opciones, de menor a mayor riesgo:
   - retirar del sitio público las fichas de psilocibina y psiloyoga y tratar el tema solo en conversación privada;
   - dejarlas como contenido informativo, sin precios ni mención de entrega de sustancias;
   - mantenerlas como están, con asesoría legal previa.
2. **Productos de la tienda.** Los suplementos en cápsulas requieren registro sanitario INVIMA (Decreto 3249 de 2006) y no pueden anunciarse con propiedades terapéuticas. La tienda afirma efectos sobre energía celular, libido, memoria y "regeneración neuronal" y no muestra número de registro ni fabricante.
3. **Publicidad y consumidor (Ley 1480 de 2011).** Las afirmaciones de resultado en salud pueden considerarse publicidad engañosa. La venta en línea exige identificar al vendedor (nombre o razón social, NIT, dirección, contacto), informar el precio total con envío e informar el derecho de retracto y las garantías.
4. **Ejercicio de terapias y psicología.** La Ley 1164 de 2007 reserva las terapias alternativas y complementarias a profesionales de la salud con formación certificada, y la psicología exige tarjeta profesional (Ley 1090 de 2006). Si el equipo anuncia "psicólogos", deben poder acreditarlo. Para lo demás, conviene hablar de "acompañamiento", "práctica" y "sesión", y evitar "tratamiento", "cura" o "sana" con sentido clínico.
5. **Datos personales (Ley 1581 de 2012).** El sitio recoge nombre, correo, teléfono y dirección. Falta la política de tratamiento, la autorización expresa (casilla) y el aviso de que los datos pasan por un tercero en el exterior. Los testimonios sobre salud y consumo de sustancias son datos sensibles: autorización escrita, o anonimizarlos.
6. **Derechos de autor (Ley 23 de 1982).** Alojar los PDF completos de obras con derechos vigentes es infracción aunque sea sin ánimo de lucro. Alternativa: reseñar los libros y enlazar a la editorial o a una librería. Los textos de dominio público sí pueden ofrecerse, cuidando que la **traducción** también lo sea. Los videos incrustados de YouTube no presentan este problema.
7. **Avisos.** Solo dos fichas tienen aviso de responsabilidad. El pie unificado ya lleva uno general; falta una página de "Aviso legal y términos" que cubra contraindicaciones, mayoría de edad y política de cancelación.

---

## E. Contenido que debes aportar

Cada punto está marcado en el código con un comentario `PENDIENTE` o el atributo `data-pendiente`.

### E.1 Equipo (`index.html`, sección `#equipo`)

- [ ] Nombre real, cargo, biografía de 2 o 3 frases y foto del psicólogo o terapeuta holístico (tarjeta "Próximamente"). Si no habrá esa persona, borrar la tarjeta y ajustar la frase "Terapeutas, psicólogos y yoguis".
- [ ] Foto de Jose Arbelaez (cuadrada, mínimo 400 × 400 px) y confirmación de su biografía y de cómo se escribe su nombre (¿"José Arbeláez"?).
- [ ] Opcional: una foto de Victoria en primer plano para el avatar (la actual es de cuerpo entero).

### E.2 Servicios

- [ ] Precio, duración y modalidad de Reiki, Sonoterapia y Meditación.
- [ ] Confirmar los precios vigentes de las demás fichas (el repo traía valores contradictorios; conservé los de cada ficha).
- [ ] Ciudad o zona, y si se atiende a domicilio, en un espacio propio o en línea.
- [ ] Decisión sobre las fichas de psilocibina y psiloyoga (D.5, punto 1).

### E.3 Tienda

- [ ] Registro INVIMA, fabricante y contenido por cápsula de Cordyceps y Melena de León.
- [ ] Datos del vendedor (nombre o razón social, NIT), costo y tiempos de envío, política de devoluciones.
- [ ] Decisión sobre el pago: enlaces de Wompi o backend desplegado.
- [ ] Un correo de contacto que no sea el personal.

### E.4 Bitácora

- [ ] Confirmar que las cuatro entradas (enero 2026, diciembre 2025, noviembre 2025, octubre 2025) corresponden a eventos reales. No pude verificarlo y su redacción parece de relleno; si no lo son, hay que reemplazarlas o retirar la sección del menú.
- [ ] Una foto por entrada, con autorización de quienes aparezcan.

### E.5 Legal y general

- [ ] Autorización escrita de Rodrigo, Alberto, la "Familia Rosales Pinzón" y la persona anónima para publicar sus testimonios.
- [ ] Dominio definitivo (para `canonical`, `og:image`, mapa del sitio).
- [ ] Decisión sobre los libros en PDF (D.5, punto 6).
- [ ] Textos de política de datos y aviso legal (puedo redactar un borrador para que lo revise un abogado).
- [ ] Sesión de fotos reales (C.5).

---

## Orden sugerido

1. Decisiones de riesgo: psilocibina, PDF, afirmaciones de salud (D.5).
2. Contenido real de la sección E, sobre todo equipo, precios y fotos.
3. Pago de la tienda y hospedaje (D.4).
4. Sistema visual de la sección C: unificar componentes y depurar el CSS (aproximadamente una jornada de trabajo).
5. Publicación, Search Console y perfil de Google.
