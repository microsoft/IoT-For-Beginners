# Envoyer des notifications avec Twilio

## Instructions

Jusqu’à présent, dans votre code, vous avez simplement enregistré la distance par rapport à la zone de géorepérage. Dans cet exercice, vous devrez ajouter une notification, par SMS ou par e-mail, lorsque les coordonnées GPS se trouvent à l’intérieur de la zone de géorepérage.

Azure Functions propose de nombreuses options de liaisons, notamment avec des services tiers tels que Twilio, une plateforme de communication.

* Inscrivez-vous pour obtenir un compte gratuit sur [Twilio.com](https://www.twilio.com)
* Consultez la documentation sur la liaison d’Azure Functions à Twilio SMS dans la [Page Microsoft Learn sur la liaison Twilio pour Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Consultez la documentation sur la liaison d’Azure Functions à Twilio SendGrid pour envoyer des e-mails dans la [Page Microsoft Learn sur les liaisons SendGrid pour Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Ajoutez la liaison à votre application Functions pour recevoir une notification lorsque les coordonnées GPS se trouvent à l’intérieur ou à l’extérieur de la zone de géorepérage, mais pas les deux.

## Barème d’évaluation

| Critères | Excellent | Satisfaisant | À améliorer |
| -------- | --------- | -------- | ----------------- |
| Configurer les liaisons des fonctions et recevoir un e-mail ou un SMS | A réussi à configurer les liaisons des fonctions et à recevoir un e-mail ou un SMS lorsque les coordonnées se trouvaient à l’intérieur ou à l’extérieur de la zone de géorepérage, mais pas les deux | A réussi à configurer les liaisons, mais n’a pas pu envoyer l’e-mail ou le SMS, ou n’a pu l’envoyer que lorsque les coordonnées se trouvaient à la fois à l’intérieur et à l’extérieur | N’a pas réussi à configurer les liaisons et à envoyer un e-mail ou un SMS |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->