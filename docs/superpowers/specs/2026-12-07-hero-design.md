# Diseño: nuevo Hero (enfoque A)

## Para qué

Que un recruiter entienda en pocos segundos qué hace Agustín, con qué tecnologías, qué construyó y cómo contactarlo, sin tener que descubrir un gesto.

## Enfoques considerados

- **A. Hero directo con los sistemas a la vista (elegido).** Todo visible al cargar. Se pierde el arrastre del logo.
- **B. Arreglar el Hero actual.** Menos trabajo, pero los proyectos siguen escondidos detrás de un gesto.

## Qué se ve

Desktop (desde `lg`), dos columnas alineadas a la izquierda:

```
 AF            Proyectos   Sobre mí                 ES / EN

 Agustín Fittipaldi              ┌────────────────────────┐
 Software Developer              │  captura del sistema   │
 Construyo los sistemas con      │       elegido          │
 los que una empresa pesquera    └────────────────────────┘
 gestiona su flota y su           [ GEDEF ]   [ SIRIUS ]
 producción.                      qué es y cuál fue mi rol
 React, .NET, SQL Server, Next.js, Node.js
 [Ver proyectos]   LinkedIn   GitHub
```

Mobile: una sola columna en ese mismo orden (texto, acciones, captura). El Hero crece según el contenido, sin altura fija, para que nada se pise.

## Comportamiento

- GEDEF y SIRIUS son pestañas: cambian la captura, la descripción y el rol. GEDEF abre por defecto. Sin rotación automática.
- "Ver proyectos" y los enlaces del menú hacen scroll a las secciones (hay que agregarles `id`).
- El único movimiento es el cambio de captura. Se respeta "reducir movimiento".

## Estilo

Paleta actual: fondo `bg-gradient`, nombre y acentos en `green`, texto en `black-100` (nunca `black-300` para texto), `orange` solo en el botón principal. Se mantiene la tipografía actual y el monograma AF pasa a ser la marca arriba a la izquierda.

## Alcance

- Componentes nuevos dentro de `app/[locale]/components/Hero/`.
- Textos en `messages/es.json` y `messages/en.json`; datos en `data/data.jsx`.
- `HeroSection.jsx` se reescribe. `HeroDescription.jsx`, `HomeDisplayCard.jsx` y `projectHomePartResponsive.jsx` quedan sin uso y **no se borran** salvo que se pida.
- El selector de idioma se queda donde está.

## Fuera de alcance

About, Proyectos y el modal (salvo agregar los `id`). Sin dependencias nuevas.

## Decisiones que tomé por vos (corregí lo que no)

- **Objetivo:** buscás empleo como desarrollador (no clientes freelance).
- **CV:** el botón se muestra aunque todavía no haya PDF; se activa cargando la ruta en `CvFiles` (`data/data.jsx`).
- **Email:** se publica fittipaldi.ag@gmail.com, junto a LinkedIn y GitHub.
- **Nombre:** se escribe "Agustín", con tilde.
- **Capturas:** elijo las más legibles de `assets/gedef` y `assets/sirius`, y reviso que no muestren datos sensibles de la empresa.

## Verificación

Lint, build y revisión visual en `es` y `en`, a 375px, 768px y 1440px.

## Cambio posterior: del mar a la planta

El diseño anterior resultaba genérico. Las pestañas se reemplazan por un recorrido de la operación (En el mar: GEDEF, Descarga, En planta: SIRIUS).

- El monograma AF es el marcador: se arrastra por la línea y la captura funde de un sistema al otro. Las paradas también se pueden tocar o usar con teclado.
- Nada queda oculto: sin interactuar se ve GEDEF y las dos paradas.
- Un único empujón del marcador al cargar; se omite con "reducir movimiento".
- La descarga que registra GEDEF llega a SIRIUS (confirmado), así que la línea continua representa una conexión real.
- Las paradas salen de `HomeProjects` (orden) y `homeProjects.<key>.stage`. "Descarga" solo aparece cuando hay dos proyectos.
- Descartado: monograma como ventana de capturas y Hero como tablero.

Ajuste: la transición entre capturas es un revelado de izquierda a derecha (no un fundido), y desde 1440px la columna de la captura es más ancha.

Ajuste: cada proyecto tiene dos fotos que alternan cada 4 segundos con el mismo revelado. Se pausa con el mouse encima y no rota con "reducir movimiento". Reemplaza el "sin rotación automática" inicial.
