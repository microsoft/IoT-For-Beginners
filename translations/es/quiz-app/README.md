# Cuestionarios

Estos son los cuestionarios previos y posteriores a las clases para [IoT para principiantes](https://aka.ms/iot-beginners). La aplicación usa Vue 3, Vue Router 4 y Vue I18n 11, con Vite para las compilaciones de desarrollo y producción.

Las preguntas de los cuestionarios se agrupan desde `src/assets/translations`. Mantén su formato JSON existente al editar las preguntas; el texto de las preguntas se muestra como texto sin formato, no como HTML ni como expresiones de mensajes de traducción.

## Configuración del proyecto

Instala Node.js 22.12 o una versión posterior de la línea Node 22, o Node 24 o posterior. Desde la carpeta `quiz-app` instala las versiones exactas registradas en el archivo de bloqueo:

```sh
npm ci
```

Inicia el servidor de desarrollo y, luego, abre la URL de localhost que se muestra en la terminal:

```sh
npm run serve
```

El servidor de desarrollo escucha en `127.0.0.1`. Mantenlo en local: no es un servidor de producción y no debe exponerse a Internet.

## Compilación y comprobación

Compila los archivos estáticos de producción en `dist`, luego revisa el código fuente con ESLint:

```sh
npm run build
npm run lint
```

Para probar localmente la compilación de producción, ejecuta `npm run preview`. Tanto los comandos de desarrollo como los de vista previa son solo para uso local.

Las pruebas de regresión del navegador cubren los cuatro idiomas compatibles, las respuestas y la finalización de los cuestionarios, la navegación y las entradas de configuración regional no compatibles. Después de compilar la aplicación de cuestionarios anterior, ejecuta estos comandos desde la raíz del repositorio para instalar las dependencias de prueba y el navegador, y luego ejecutar las pruebas:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Implementación en Azure

Implementa el contenido de `quiz-app/dist`, no el árbol de código fuente ni el servidor de desarrollo. En [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), conecta tu bifurcación y usa esta configuración de compilación:

| Configuración | Valor |
| --- | --- |
| Ubicación de la aplicación | `quiz-app` |
| Ubicación de API | Déjalo vacío |
| Ubicación de salida | `dist` |
| Node.js | Una versión compatible con `package.json` |

Deja que Azure genere el flujo de trabajo de implementación y almacena su token de implementación como secreto de GitHub Actions. Nunca pongas el token en el código fuente.

El archivo incluido `public/staticwebapp.config.json` reescribe las rutas del lado del cliente, como `/quiz/1` a `index.html`, para que funcione al actualizar una URL de un cuestionario. Otros alojamientos estáticos necesitan la misma alternativa de historial. Para implementar en un subdirectorio, establece la `base` opción en `vite.config.mjs`; el enrutador usa esa base automáticamente.

Créditos: Basado en [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->