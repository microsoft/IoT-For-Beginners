# Értesítések küldése Twilio használatával

## Utasítások

Eddig a kódban csak a geokerítésig mért távolságot naplóztad. Ebben a feladatban értesítést kell hozzáadnod – szöveges üzenetet vagy e-mailt –, amely akkor érkezik, amikor a GPS-koordináták a geokerítésen belül vannak.

Az Azure Functions számos kötési lehetőséget kínál, többek között harmadik féltől származó szolgáltatásokhoz, például a Twilióhoz, egy kommunikációs platformhoz.

* Regisztrálj egy ingyenes fiókot a következő oldalon: [Twilio.com](https://www.twilio.com)
* Olvasd el az Azure Functions Twilio SMS-hez való kötéséről szóló dokumentációt a következő oldalon: [A Microsoft dokumentációjának Twilio-kötésekről szóló oldala az Azure Functions szolgáltatáshoz](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Olvasd el az Azure Functions Twilio SendGridhez való kötéséről, e-mailek küldéséhez szóló dokumentációt a következő oldalon: [A Microsoft dokumentációjának SendGrid-kötésekről szóló oldala az Azure Functions szolgáltatáshoz](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Add hozzá a kötést a Functions-alkalmazásodhoz, hogy értesítést kapj, amikor a GPS-koordináták a geokerítésen belül vagy kívül vannak – de ne mindkét esetben.

## Értékelési szempontok

| Kritériumok | Kiváló | Megfelelő | Fejlesztésre szorul |
| -------- | --------- | -------- | ----------------- |
| A függvénykötések konfigurálása, valamint e-mail vagy SMS fogadása | Sikerült konfigurálni a függvénykötéseket, és e-mailt vagy SMS-t fogadni, amikor a koordináták a geokerítésen belül vagy kívül voltak, de mindkét esetben nem | Sikerült konfigurálni a kötéseket, de nem sikerült e-mailt vagy SMS-t küldeni, vagy csak akkor sikerült küldeni, amikor a koordináták a geokerítésen belül és kívül is voltak | Nem sikerült konfigurálni a kötéseket és e-mailt vagy SMS-t küldeni |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->