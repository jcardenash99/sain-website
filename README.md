# Surtidor Autoindustrial SAIN: sitio web

Página de presentación de Surtidor Autoindustrial SAIN (Fusagasugá, Cundinamarca).

## Objetivo
Que el visitante conozca los tipos de repuestos y las marcas de vehículos
que manejamos, y nos escriba por WhatsApp.

## Tecnologías
HTML, CSS y JavaScript (sitio estático).

## Estado
En construcción. Catálogo de productos: fase posterior.

## Diario de desarrollo

### Fase 1: Repositorio y entorno de trabajo
- Creé el repositorio en GitHub y lo vinculé a Visual Studio Code.
- Agregué las carpetas necesarias para trabajar: `css/`, `js/` e `img/` (con `logo/`, `fotos/` y `marcas/`).
- Modifiqué el README e hice `push` al repositorio.
- Instalé la extensión **Live Server**, que sirve para ver la página mientras la construyo, sin tener que subirla a internet.

### Fase 2: Estructura base del HTML
Creé `index.html`, el archivo que contiene el código HTML de la página. Está organizado con `<header>`, `<nav>`, `<main>`, `<section>` y `<footer>`.

Etiquetas fundamentales que aprendí:
- `<!DOCTYPE html>`: avisa que el archivo es HTML5 (la versión moderna) y evita que el navegador use el modo de compatibilidad con páginas antiguas.
- `<html lang="es">`: indica que la página está en español.
- `<meta name="viewport" content="width=device-width, initial-scale=1.0">`: adapta la página al ancho de la pantalla del celular.
- `<meta name="description" content="...">`: la descripción que el buscador puede mostrar bajo el título.
- `<meta charset="UTF-8">`: la codificación de caracteres. UTF-8 soporta tildes, ñ, signos de interrogación, símbolos de dinero, emojis, etc. Hay sistemas que usan ASCII, que solo soporta 128 caracteres (sin tildes ni ñ).
- La conexión entre `<a href="#ubicacion">` y `<section id="ubicacion">`: el enlace lleva a la sección que tiene ese mismo `id`.

### Fase 3: Contenido real y estandarización de imágenes
Cuatro etiquetas nuevas:
1. `<ul>` para una lista de viñetas y `<li>` para cada elemento.
2. `<img src="" alt="" loading="lazy">`: `src` es la ubicación de la imagen y `alt` su nombre o descripción. Con `loading="lazy"` la imagen no se carga al abrir la página, sino cuando el usuario llega a ella; sirve para ahorrar datos de red.
3. `<address>`: se usa para escribir la dirección. El navegador suele mostrarla en cursiva, pero su función es marcar información de contacto.
4. `<iframe>`: incrusta otra página dentro de la mía. Aquí lo uso con el código que genera Google Maps para mostrar el mapa.

En el enlace de WhatsApp (`<a>`) añadí dos atributos:
- `target="_blank"`: abre el enlace en una pestaña nueva.
- `rel="noopener noreferrer"`: medida de seguridad, para que la otra página no pueda tomar control de la mía.

**Estandarizar el tamaño de las imágenes:** creé `css/styles.css` con dos reglas: una que mete las imágenes en una caja del mismo tamaño (`object-fit: contain`, para los logos) y otra que las recorta si hace falta (`object-fit: cover`, para las fotos). Lo enlacé al HTML con:

```html
<link rel="stylesheet" href="css/styles.css">
```

> Pendiente: es posible que esta solución necesite ajustes más adelante, o que toque redimensionar algunas imágenes una por una.

### Fase 4: Identidad visual con CSS
Agregué identidad visual conectando el HTML con el CSS: el HTML define qué elementos hay y el CSS define cómo se ven.

1. **Paleta de colores:** en `css/styles.css` creé la regla `:root { }`, donde se guardan los colores como **variables** (por ejemplo `--color-primario: #1A3C6E;`). Luego se usan en cualquier parte del CSS con `var(--color-primario)`, así que cambiar un color en un solo lugar actualiza toda la página.
2. **Tipografía:** se agregó al HTML con tres etiquetas `<link>` dentro del `<head>` (dos `preconnect` y una de hoja de estilos), que vinculan la fuente con el servidor de Google Fonts. Después, en el CSS, la propiedad `font-family` del `body` indica que se use esa fuente.
3. **Color de los títulos:** en el CSS se llama a las etiquetas `<h1>` y `<h2>` del HTML y se les asigna el color declarado antes en `:root` (con `var()`), junto con el espaciado entre líneas (`line-height`).
4. **Encabezado:** en `<header>` uso `display: flex` para colocar los ítems en fila. Su posición se configura con:
   - `flex-wrap: wrap`: si los elementos no caben en el ancho de la pantalla, pasan a la línea siguiente (útil en celular).
   - `justify-content: space-between`: reparte el espacio horizontal, con el logo a un lado y el menú al otro.
   - `align-items: center`: los centra en vertical.
   - `gap`: deja un espacio entre elementos.
5. **Tamaño de las cajas:** con `box-sizing: border-box` aplicado a todos los elementos (`*, *::before, *::after`), el `width` incluye el padding y el borde, lo que hace los tamaños más predecibles y evita desbordes horizontales.
6. **Botón de WhatsApp:** creé la clase `.btn-whatsapp` en el CSS y la apliqué al enlace con `class="btn-whatsapp"`. Una clase permite reutilizar el mismo estilo en varios elementos.
### Fase 5: Diseño de las secciones
Organicé el contenido de las secciones Repuestos y Marcas con CSS Grid y Flexbox, y adapté la página al celular.

1. **Tarjetas de repuestos:** en el HTML cada categoría quedó dentro de una etiqueta `<article class="tarjeta">` con su imagen, un título `<h3>` y una descripción `<p>`. Todas las tarjetas se agrupan en un `<div class="grid-tarjetas">`, una caja genérica que sirve para agrupar elementos.
2. **CSS Grid:** en el CSS, `display: grid` organiza los elementos en filas y columnas (Flexbox solo lo hace en una dirección). Con `grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))` se crean tantas columnas como quepan, de mínimo 240 px, y la unidad `1fr` reparte el espacio sobrante. Por eso en computador se ven varias tarjetas por fila y en celular una sola, sin escribir reglas aparte.
3. **Apariencia de las tarjetas:** `box-shadow` agrega una sombra suave y `border-radius` redondea las esquinas.
4. **Marcas:** envolví los logos en un `<div class="grid-marcas">` y usé `display: flex` con `flex-wrap: wrap` y `justify-content: center` para que queden alineados y centrados.
5. **Adaptación al celular:** con `@media (max-width: 600px)` escribí reglas que solo se aplican cuando la pantalla mide 600 px o menos (menos espacio interno en las secciones y encabezado centrado). Para probarlo, achico la ventana del navegador o uso el modo celular (`F12` → `Ctrl+Shift+M`).
6. **Error que me tocó resolver:** las tarjetas no mostraban las imágenes porque las fotos estaban en `.jpeg` y en el HTML las llamé `.jpg`. Aunque es el mismo formato, para el navegador son nombres distintos. Solución: dejar todas las fotos con la misma extensión y en minúscula.
![Tarjetas de repuestos en computador](docs/capturas/fase-5-tarjetas-escritorio.jpg)
![Tarjetas de repuestos en celular](docs/capturas/fase-5-tarjetas-celular.jpg)
### Fase 6: Detalles con JavaScript
Agregué tres mejoras de interacción: el desplazamiento suave, el botón flotante de WhatsApp y el menú desplegable para celular.

1. **Desplazamiento suave:** con `scroll-behavior: smooth` en la etiqueta `html` del CSS, cuando se oprime un atajo del menú la página se desliza hacia la sección en lugar de saltar.
2. **Botón flotante de WhatsApp:** en el HTML es una etiqueta `<a class="whatsapp-flotante">` con el texto "WhatsApp" y el enlace con el número (`wa.me/57...`), con `target="_blank"` y `rel="noopener noreferrer"`. En el CSS se manejan sus características y su interacción con la interfaz: `position: fixed` lo deja pegado a la pantalla aunque se haga scroll, `right` y `bottom` lo ubican en la esquina inferior derecha y `z-index` lo pone por encima de los demás elementos.
3. **Menú desplegable para celular:**
   - **HTML:** agregué un `<button class="menu-toggle">` dentro del `<header>` y le puse `id="menu"` a la etiqueta `<nav>`. Los atributos `aria-expanded` y `aria-controls` indican a los lectores de pantalla si el menú está abierto o cerrado.
   - **CSS:** el botón está oculto por defecto y solo se muestra dentro de `@media (max-width: 600px)`. En esa misma media query el `<nav>` queda con `display: none`, y la clase `nav.abierto` lo vuelve a mostrar.
   - **JavaScript:** creé `js/main.js`, enlazado con `<script src="js/main.js">` antes de `</body>`. Con `addEventListener("click", ...)` el botón ejecuta una función que usa `classList.toggle("abierto")` para poner o quitar la clase `abierto` del menú. También cierra el menú cuando se elige una sección. El diseño queda en el CSS y la lógica en el JavaScript.
4. **Error que me tocó resolver:** el menú desplegable no mostraba las opciones, aunque el botón sí reaccionaba. Por accidente había dejado una etiqueta `<nav>` adicional dentro de la del menú. La regla `nav { display: none; }` del CSS se aplicaba también a la interna, así que el menú abría, pero su contenido seguía oculto. Lo solucioné dejando un solo `<nav id="menu">`. Para encontrarlo usé las herramientas de desarrollo del navegador (`F12` → Elements), donde vi que el JavaScript sí funcionaba y que el problema estaba en la estructura del HTML.

![Boton de Whatsapp flotante y menu desplegado en celular](docs/capturas/boton_whatsapp_flotante_y_menu_desplegado.png)

### Fase 7: Pulido para publicar
En esta etapa me encargué principalmente de establecer el ícono de la pestaña (favicon) para computador y app móvil con la plataforma realfavicongenerator.net. Además, con ayuda de Squoosh, procesé las imágenes para que pesen menos y la página consuma menos datos.

**Auditoría con Lighthouse:** aprendí a realizar una auditoría de la página. Para acceder se abre DevTools (`F12`) y se busca la pestaña **Lighthouse**, donde se analiza la versión móvil. El primer resultado fue: rendimiento 92, accesibilidad 91, buenas prácticas 77 y SEO 100.

El puntaje bajo de buenas prácticas se debía principalmente al mapa de Google incrustado en la página, porque el `<iframe>` carga 27 cookies de terceros apenas se abre la página. Por eso cambié la forma de mostrar el mapa:
- **HTML:** reemplacé el `<iframe>` por un `<div class="mapa">` con un botón "Ver mapa", que le pregunta al usuario si quiere verlo. La URL del mapa queda guardada en el atributo `data-src`, sin cargarse.
- **CSS:** agregué tres reglas: `.mapa` (la caja donde queda el mapa), `.mapa-boton` (las características del botón) y `.mapa iframe` (el tamaño del mapa una vez cargado).
- **JavaScript:** en `main.js`, cuando el usuario hace clic en el botón, el código crea el `<iframe>` con `createElement`, le asigna la URL guardada en `data-src` y reemplaza el botón por el mapa con `replaceChildren`. Así Google no recibe ninguna petición hasta que alguien lo pide.

Con esto, el puntaje de buenas prácticas subió a 100.

**Error que me tocó resolver:** después del cambio, el puntaje bajó a 73 y la consola mostraba `TypeError: Cannot read properties of null`. El JavaScript no encontraba el elemento `#mapa` porque no había guardado los cambios en el HTML (`Ctrl+S`), así que el `<iframe>` viejo seguía cargando. Para evitar este tipo de error, agregué `if (contenedorMapa)` en el JavaScript, que ejecuta el código solo si el elemento existe.

<<<<<<< HEAD
![Ícono de pestaña en navegador](docs/capturas/icono_pestana.jpg)
=======
![Ícono de pestaña en navegador](docs/capturas/icono_pestana.jpg)
>>>>>>> b40d0cc6d076e88b1705e32a1122046cdf7ce453
