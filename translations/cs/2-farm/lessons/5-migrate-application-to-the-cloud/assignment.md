# Přidání ručního ovládání relé

## Pokyny

Bezserverový kód lze spustit mnoha různými způsoby, mimo jiné požadavky HTTP. Pomocí spouštěčů HTTP můžete přidat ruční ovládání relé, které někomu umožní zapnout nebo vypnout relé prostřednictvím webového požadavku.

V tomto zadání je potřeba do aplikace Functions přidat dva spouštěče HTTP pro zapínání a vypínání relé. Znovu přitom využijete poznatky z této lekce o odesílání příkazů zařízení.

Několik tipů:

* Spouštěč HTTP můžete do stávající aplikace Functions přidat pomocí následujícího příkazu:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Nahraďte `<trigger name>` názvem svého spouštěče HTTP. Použijte například `relay_on` a `relay_off`

* Spouštěče HTTP mohou mít řízení přístupu. Ve výchozím nastavení vyžadují, aby byl při spuštění předán v adrese URL klíč API specifický pro danou funkci. V tomto zadání můžete toto omezení odstranit, aby funkci mohl spustit kdokoli. Chcete-li to provést, aktualizujte `authLevel` nastavení v souboru `function.json` pro spouštěče HTTP na následující hodnotu:

    ```json
    "authLevel": "anonymous"
    ```

    > Více informací o tomto řízení přístupu najdete v [dokumentaci ke klíčům pro přístup k funkcím](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* Spouštěče HTTP ve výchozím nastavení podporují požadavky GET a POST. To znamená, že je můžete volat pomocí webového prohlížeče – webové prohlížeče odesílají požadavky GET.

    Při místním spuštění aplikace Functions se zobrazí adresa URL spouštěče:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Vložte adresu URL do prohlížeče a stiskněte `return`, nebo `Ctrl+click` (`Cmd+click` v systému macOS) kliknutím na odkaz v okně terminálu ve VS Code ho otevřete ve výchozím prohlížeči. Tím se spustí spouštěč.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Při nasazení aplikace Functions bude adresa URL spouštěče HTTP:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Kde `<functions app name>` je název vaší aplikace Functions a `<trigger name>` je název vašeho spouštěče.

## Hodnoticí kritéria

| Kritéria | Vynikající | Dostatečné | Je třeba zlepšit |
| -------- | --------- | -------- | ----------------- |
| Vytvoření spouštěčů HTTP | Vytvořeny 2 spouštěče pro zapínání a vypínání relé s odpovídajícími názvy | Vytvořen jeden spouštěč s odpovídajícím názvem | Nepodařilo se vytvořit žádný spouštěč |
| Ovládání relé pomocí spouštěčů HTTP | Oba spouštěče bylo možné připojit k IoT Hubu a správně ovládat relé | Jeden spouštěč bylo možné připojit k IoT Hubu a správně ovládat relé | Spouštěče nebylo možné připojit k IoT Hubu |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->