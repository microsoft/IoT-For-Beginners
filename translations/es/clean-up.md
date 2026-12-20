# Limpia tu proyecto

Después de completar cada proyecto, es recomendable eliminar los recursos en la nube.

En las lecciones de cada proyecto, es posible que hayas creado algunos de los siguientes recursos:

* Un grupo de recursos
* Un IoT Hub
* Registros de dispositivos IoT
* Una cuenta de almacenamiento
* Una aplicación de Functions
* Una cuenta de Azure Maps
* Un proyecto de Custom Vision
* Un Azure Container Registry
* Un recurso de Cognitive Services

La mayoría de estos recursos no tendrán ningún costo: o bien son completamente gratuitos, o estás usando un nivel gratuito. En el caso de los servicios que requieren un nivel de pago, los habrás usado dentro de los límites incluidos en la asignación gratuita, o solo te costarán unos centavos.

Aunque los costos sean relativamente bajos, vale la pena eliminar estos recursos cuando hayas terminado. Por ejemplo, solo puedes tener un IoT Hub con el nivel gratuito, así que, si quieres crear otro, tendrás que usar un nivel de pago.

Todos tus servicios se crearon dentro de grupos de recursos, lo que facilita su administración. Puedes eliminar el grupo de recursos y, junto con él, se eliminarán todos los servicios que contiene.

Para eliminar el grupo de recursos, ejecuta el siguiente comando en tu terminal o símbolo del sistema:

```sh
az group delete --name <resource-group-name>
```

Sustituye `<resource-group-name>` por el nombre del grupo de recursos que te interesa.

Aparecerá un mensaje de confirmación:

```output
Are you sure you want to perform this operation? (y/n): 
```

Escribe `y` para confirmar y eliminar el grupo de recursos.

La eliminación de todos los servicios tardará un poco.

> 💁 Puedes leer más sobre cómo eliminar grupos de recursos en la [documentación sobre la eliminación de grupos de recursos y recursos de Azure Resource Manager en Microsoft Docs](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->