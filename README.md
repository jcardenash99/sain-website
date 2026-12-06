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