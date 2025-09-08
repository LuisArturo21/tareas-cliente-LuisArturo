# Tarea 1 - CV en línea (HTML + Sass + Gulp)

## Descripción
Proyecto que genera un CV en línea a partir de datos en `data.json`. Cambios en el JSON (proyectos, skills, contacto) se reflejan en la página sin tocar el HTML.

## Estructura
- `src/` → código fuente (HTML, SCSS, JS, imágenes, `data.json`)
- `dist/` → bundle final generado por `npm run build` (debe contener archivos listos para desplegar)

## Requisitos implementados
- Transformación de Sass a CSS
- Copia de HTML, imágenes, js y JSON a `dist/`
- `build` que genera `dist`
- `.gitignore` ignora `dist` y `node_modules`
- Formulario de contacto que envía correo (usando FormSubmit)
- Validación de formulario (cliente)
- SASS: parciales, variables, mixins, función, media queries

## Cómo ejecutar
1. Abrir terminal en la carpeta `tarea1`.
2. Instalar dependencias: npm install
3. Generar bundle final:npm run build

→ El contenido listo estará en `tarea1/dist`.


⚠️ Nota: Para que el CV cargue correctamente los datos desde `data.json`, abra el proyecto con un servidor local. Para eso

1. Ejecutar:
    npx serve dist
2. Abrir la URL que indique el terminal (http://localhost:3000)


## Cambiar la cuenta de correo del formulario
Edita `src/data.json` y reemplaza:
```json
"contact": { "email": "tu-email@ejemplo.com" }

