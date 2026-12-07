# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Portfolio personal de Agustín Fittipaldi: una sola página (Hero, About, Proyectos) en español e inglés. Next.js 13.4 (App Router), JavaScript sin TypeScript, Tailwind 3, next-intl 3.

**Respondé siempre en español.**

## Reglas de trabajo

- **Git:** se trabaja en `dev`; `master` es la principal y solo recibe cambios por merge/PR. Commit y push únicamente cuando se pida. Mensajes de commit en español.
- **Textos:** todo texto visible va en `messages/es.json` **y** `messages/en.json`, nunca hardcodeado en componentes. `es` es el idioma por defecto.
- **Responsive:** cada cambio tiene que verse bien en mobile y en desktop.
- **Diseño:** usar la paleta y el estilo existentes; no rediseñar sin que se pida.
- **Dependencias:** consultar antes de instalar cualquier librería.
- **Código legacy:** no editarlo, no borrarlo y no usarlo como referencia (ver abajo).

## Comandos

```bash
npm run dev      # http://localhost:3000 (redirige a /es o /en)
npm run build
npm run start    # sirve el build
npm run lint
npx next lint --file "app/[locale]/components/HeroSection.jsx"   # lint de un solo archivo
```

No hay tests ni framework de testing. Los cambios se verifican con lint, build y revisión visual en el navegador, en ambos idiomas.

## Arquitectura

### Internacionalización

`middleware.js` redirige las rutas sin locale según `Accept-Language` → `app/[locale]/layout.jsx` valida el locale y monta `NextIntlClientProvider` → `i18n.js` carga `messages/{locale}.json`. El render es estático (`generateStaticParams` + `unstable_setRequestLocale`, que hay que llamar en cada layout/page nuevo).

La lista de locales está duplicada en `middleware.js`, `layout.jsx` y `LanguageSwitcher.jsx`. El switcher guarda la preferencia en `localStorage`.

### Contenido de proyectos: datos + traducciones

Cada proyecto se arma uniendo dos fuentes por la propiedad `key`:

| | Datos no traducibles (imágenes, videos, tecnologías, link) | Textos |
|---|---|---|
| Tarjetas del Hero | `HomeProjects` en `data/data.jsx` | `homeProjects.<key>` |
| Sección Proyectos y modal | `ProjectsData` en `data/projectsData.jsx` | `projectsData.<key>` |

La unión la hacen `getHomeProjectsWithTranslations` y `getProjectsWithTranslations` con `t.raw(...)`. Las claves del JSON pisan las del objeto estático; `video` se mezcla, y `details[i]` recibe `detailImages[i]` por posición. Los componentes leen campos opcionales, así que al agregar un campo o proyecto hay que revisar qué proyectos no lo tienen.

El Hero usa `data[0]` y `data[1]` por posición. El orden de `ProjectsData` define el orden en pantalla (el campo `id` no se usa para ordenar).

### Componentes

- `app/[locale]/page.jsx` compone `HeroSection` → `About` → `Projects`.
- **Hero:** un logo arrastrable controla la opacidad de las tres columnas mediante motion values. Por encima de 1200px (medido en JS con `useWindowSize`) se arrastra en X y usa `landingPage/HomeDisplayCard`; por debajo se arrastra en Y y usa `ProjectHomePart/projectHomePartResponsive`. Ese corte no coincide con los breakpoints de Tailwind: revisar ambos.
- **Proyectos:** `projects.jsx` → `ProjectsListContainer` → `ProjectsList` (estado del proyecto activo y modal) → `ProjectCard` / `ProjectDetails/ModalProject`. La transición tarjeta → modal depende de que los `layoutId` de framer-motion coincidan en ambos lados.

### Animaciones

Conviven `framer-motion`, `motion/react` (solo en `ProjectDetailsCotainer.jsx`, nombre escrito así) y `gsap` (`KeyContributions.jsx`). Seguir la que ya use el archivo que se edita.

### Estilos

- `tailwind.config.js` **redefine** `black`, `blue`, `green`, `orange`, `purple`, `yellow` y `rose`: `bg-black` es `#191d29`, no negro puro, y solo existen los tonos declarados ahí. Un plugin expone cada color como variable CSS (`var(--green-500)`).
- Los fondos compuestos (`bg-gradient`, `bg-gradient-about`, `bg-card-gradient`, `animateBorderBox`) están en `app/[locale]/globals.css`.
- Las animaciones `ping-slow`, `rotate`, `aurora` y `accordion-*` están bajo `extend.bgMovement` en vez de `extend.animation`, por lo que Tailwind no genera esas clases.

### Assets e imports

- Alias `@/*` → raíz del repo.
- Las imágenes van en `assets/` y se importan estáticamente; los videos que se sirven van en `public/videos/` y se referencian por ruta (`/videos/...`). Los `.mp4` dentro de `assets/` no se sirven.
- Un import `*.svg` devuelve un componente React (SVGR); con `?url` devuelve la URL.
- `components/` (raíz) tiene piezas genéricas; `app/[locale]/components/`, las de la página.
- `components.json` (shadcn) apunta a `app/globals.css`, que no existe: ajustar la ruta antes de usar el CLI de shadcn.

## Código legacy (no lo usa la página)

- En `app/[locale]/components/`: `Projects/projects(Domino).jsx`, `ModalProjects/`, `ProjectDialog/`, `Sliders/`, `ProjectHomePart/projectHomePart.jsx`.
- En `components/`: `ui/`, y dentro de `customComponents/`: `AccordionShowMore`, `BgGradientAnim/`, `BgMovement/`, `CarouselCustom/`, `Subtitle`, `scrollReveal/`.

`customComponents/GlowingEffect.jsx` **sí** está en uso.

## Estilo de código

Indentación de 4 espacios, comillas simples, punto y coma (no hay Prettier configurado; `components/ui/button.jsx` es una excepción generada).
