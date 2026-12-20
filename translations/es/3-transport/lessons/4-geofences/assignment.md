# Enviar notificaciones mediante Twilio

## Instrucciones

Hasta ahora, en tu código solo has registrado la distancia hasta la geocerca. En esta tarea tendrás que agregar una notificación, ya sea un mensaje de texto o un correo electrónico, cuando las coordenadas GPS estén dentro de la geocerca.

Azure Functions ofrece muchas opciones de enlaces, incluidos los que permiten conectarse a servicios de terceros como Twilio, una plataforma de comunicaciones.

* Regístrate para obtener una cuenta gratuita en [Twilio.com](https://www.twilio.com)
* Lee la documentación sobre cómo enlazar Azure Functions con Twilio SMS en la página de [documentación de Microsoft sobre los enlaces de Twilio para Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Lee la documentación sobre cómo enlazar Azure Functions con Twilio SendGrid para enviar correos electrónicos en la página de [documentación de Microsoft sobre los enlaces de SendGrid para Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Agrega el enlace a tu aplicación de Functions para recibir una notificación cuando las coordenadas GPS estén dentro o fuera de la geocerca, pero no en ambas situaciones.

## Criterios de evaluación

| Criterios | Sobresaliente | Adecuado | Necesita mejorar |
| -------- | --------- | -------- | ----------------- |
| Configura los enlaces de Functions y recibe un correo electrónico o un SMS | Pudo configurar los enlaces de Functions y recibir un correo electrónico o un SMS cuando las coordenadas estaban dentro o fuera de la geocerca, pero no en ambas situaciones | Pudo configurar los enlaces, pero no pudo enviar el correo electrónico o el SMS, o solo pudo enviarlo cuando las coordenadas estaban tanto dentro como fuera de la geocerca | No pudo configurar los enlaces ni enviar un correo electrónico o un SMS |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->