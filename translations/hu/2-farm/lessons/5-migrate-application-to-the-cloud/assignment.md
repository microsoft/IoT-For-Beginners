# Kézi relévezérlés hozzáadása

## Utasítások

A szerver nélküli kódot számos különböző esemény indíthatja el, például HTTP-kérések. A HTTP-eseményindítók segítségével manuális felülbírálást adhatsz a relé vezérléséhez, így valaki egy webes kérésből be- vagy kikapcsolhatja a relét.

Ehhez a feladathoz két HTTP-eseményindítót kell hozzáadnod a Functions-alkalmazásodhoz a relé be- és kikapcsolásához. Használd fel az ebben a leckében tanultakat, hogy parancsokat küldj az eszköznek.

Néhány tipp:

* A következő paranccsal HTTP-eseményindítót adhatsz a meglévő Functions-alkalmazásodhoz:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Cseréld le `<trigger name>` a HTTP-eseményindítód nevére. Használj például ilyet: `relay_on` és `relay_off`

* A HTTP-eseményindítókhoz hozzáférés-vezérlés is beállítható. Alapértelmezés szerint a futtatásukhoz az URL-lel együtt át kell adni egy, az adott függvényhez tartozó API-kulcsot. Ehhez a feladathoz eltávolíthatod ezt a korlátozást, hogy bárki futtathassa a függvényt. Ehhez módosítsd a `authLevel` beállítást a HTTP-eseményindítókhoz tartozó `function.json` fájlban a következőre:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Erről a hozzáférés-vezérlésről többet olvashatsz a következő dokumentációban: [Függvényelérési kulcsok dokumentációja](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* A HTTP-eseményindítók alapértelmezés szerint GET- és POST-kéréseket támogatnak. Ez azt jelenti, hogy webböngészőből is meghívhatod őket – a webböngészők GET-kéréseket küldenek.

    Amikor helyben futtatod a Functions-alkalmazásodat, megjelenik az eseményindító URL-címe:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Illeszd be az URL-címet a böngésződbe, és nyomd meg a `return`billentyűt, vagy `Ctrl+click` (`Cmd+click` macOS-en) kattints a VS Code terminálablakában megjelenő hivatkozásra, hogy megnyisd az alapértelmezett böngésződben. Ezzel futtatod az eseményindítót.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* A Functions-alkalmazás üzembe helyezése után a HTTP-eseményindító URL-címe a következő lesz:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Ahol `<functions app name>` a Functions-alkalmazásod neve, `<trigger name>` pedig az eseményindítód neve.

## Értékelési szempontok

| Szempontok | Kiváló | Megfelelő | Fejlesztésre szorul |
| -------- | --------- | -------- | ----------------- |
| HTTP-eseményindítók létrehozása | Létrehozott 2 eseményindítót a relé be- és kikapcsolásához, megfelelő nevekkel | Létrehozott egy megfelelő nevű eseményindítót | Nem sikerült eseményindítót létrehoznia |
| A relé vezérlése a HTTP-eseményindítókkal | Mindkét eseményindítót sikerült csatlakoztatnia az IoT Hubhoz, és megfelelően vezérelte a relét | Egy eseményindítót sikerült csatlakoztatnia az IoT Hubhoz, és megfelelően vezérelte a relét | Nem sikerült csatlakoztatnia az eseményindítókat az IoT Hubhoz |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->