# Añadir control manual del relé

## Instrucciones

El código sin servidor puede activarse de muchas formas distintas, incluidas las solicitudes HTTP. Puedes usar activadores HTTP para añadir una anulación manual al control del relé, lo que permite que alguien lo encienda o apague mediante una solicitud web.

Para esta tarea, debes añadir dos activadores HTTP a tu aplicación de Functions para encender y apagar el relé, reutilizando lo que has aprendido en esta lección para enviar comandos al dispositivo.

Algunas sugerencias:

* Puedes añadir un activador HTTP a tu aplicación de Functions existente con el siguiente comando:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Reemplaza `<trigger name>` por el nombre de tu activador HTTP. Usa algo como `relay_on` y `relay_off`

* Los activadores HTTP pueden tener control de acceso. De forma predeterminada, requieren que se pase una clave de API específica de la función en la URL para ejecutarla. Para esta tarea, puedes quitar esta restricción para que cualquiera pueda ejecutar la función. Para ello, actualiza el `authLevel` ajuste en el archivo `function.json` para los activadores HTTP con lo siguiente:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Puedes obtener más información sobre este control de acceso en la [documentación sobre las claves de acceso a Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* De forma predeterminada, los activadores HTTP admiten solicitudes GET y POST. Esto significa que puedes llamarlos desde tu navegador web; los navegadores web realizan solicitudes GET.

    Cuando ejecutes tu aplicación de Functions localmente, verás la URL del activador:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Pega la URL en tu navegador y pulsa `return`, o `Ctrl+click` (`Cmd+click` en macOS) el enlace en la ventana del terminal de VS Code para abrirlo en tu navegador predeterminado. Esto ejecutará el activador.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Cuando implementes la aplicación de Functions, la URL del activador HTTP será:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Donde `<functions app name>` es el nombre de tu aplicación de Functions, y `<trigger name>` es el nombre de tu activador.

## Rúbrica

| Criterios | Sobresaliente | Adecuado | Necesita mejorar |
| -------- | --------- | -------- | ----------------- |
| Crear activadores HTTP | Se crearon 2 activadores con nombres apropiados para encender y apagar el relé | Se creó un activador con un nombre apropiado | No se pudo crear ningún activador |
| Controlar el relé desde los activadores HTTP | Se pudieron conectar ambos activadores a IoT Hub y controlar el relé correctamente | Se pudo conectar un activador a IoT Hub y controlar el relé correctamente | No se pudieron conectar los activadores a IoT Hub |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->