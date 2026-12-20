# Pridanie manuálneho ovládania relé

## Pokyny

Bezserverový kód možno spustiť mnohými rôznymi spôsobmi vrátane požiadaviek HTTP. Pomocou spúšťačov HTTP môžete pridať manuálne ovládanie relé, ktoré umožní niekomu zapnúť alebo vypnúť relé prostredníctvom webovej požiadavky.

V tejto úlohe musíte do aplikácie Functions pridať dva spúšťače HTTP na zapínanie a vypínanie relé. Využite pritom poznatky z tejto lekcie a odošlite príkazy zariadeniu.

Niekoľko tipov:

* Spúšťač HTTP môžete pridať do existujúcej aplikácie Functions pomocou nasledujúceho príkazu:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Nahraďte `<trigger name>` názvom svojho spúšťača HTTP. Použite napríklad `relay_on` a `relay_off`

* Spúšťače HTTP môžu mať riadenie prístupu. Predvolene vyžadujú, aby sa spolu s URL na spustenie odovzdal kľúč rozhrania API špecifický pre funkciu. V tejto úlohe môžete toto obmedzenie odstrániť, aby funkciu mohol spustiť ktokoľvek. Urobíte to tak, že v súbore `authLevel` nastavenie `function.json` pre spúšťače HTTP zmeníte na nasledujúcu hodnotu:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Viac informácií o tomto riadení prístupu nájdete v dokumentácii [Kľúče na prístup k funkciám](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* Spúšťače HTTP predvolene podporujú požiadavky GET a POST. Môžete ich teda volať pomocou webového prehliadača – webové prehliadače odosielajú požiadavky GET.

    Keď aplikáciu Functions spustíte lokálne, zobrazí sa URL spúšťača:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Vložte URL do prehliadača a stlačte `return`, prípadne `Ctrl+click` (`Cmd+click` v systéme macOS) kliknutím na odkaz v okne terminálu vo VS Code ho otvorte v predvolenom prehliadači. Tým sa spustí spúšťač.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Po nasadení aplikácie Functions bude URL spúšťača HTTP vyzerať takto:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    kde `<functions app name>` je názov vašej aplikácie Functions a `<trigger name>` je názov vášho spúšťača.

## Hodnotiaca rubrika

| Kritériá | Výborné | Dostatočné | Vyžaduje zlepšenie |
| -------- | --------- | -------- | ----------------- |
| Vytvorenie spúšťačov HTTP | Vytvoril/-a 2 spúšťače na zapínanie a vypínanie relé s vhodnými názvami | Vytvoril/-a jeden spúšťač s vhodným názvom | Nepodarilo sa vytvoriť žiadny spúšťač |
| Ovládanie relé pomocou spúšťačov HTTP | Podarilo sa pripojiť oba spúšťače k IoT Hubu a správne ovládať relé | Podarilo sa pripojiť jeden spúšťač k IoT Hubu a správne ovládať relé | Nepodarilo sa pripojiť spúšťače k IoT Hubu |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->