# Použitie certifikátu X.509 v kóde zariadenia – virtuálny hardvér IoT a Raspberry Pi

V tejto časti lekcie pripojíte svoje virtuálne zariadenie IoT alebo Raspberry Pi k službe IoT Hub pomocou certifikátu X.509.

## Pripojenie zariadenia k službe IoT Hub

Ďalším krokom je pripojenie zariadenia k službe IoT Hub pomocou certifikátov X.509.

### Úloha – pripojenie k službe IoT Hub

1. Skopírujte súbory s kľúčom a certifikátom do priečinka, v ktorom sa nachádza kód vášho zariadenia IoT. Ak používate Raspberry Pi cez VS Code Remote SSH a kľúče ste vytvorili na svojom PC alebo Macu, súbory môžete skopírovať ich presunutím myšou do Prieskumníka vo VS Code.

1. Otvorte `app.py` súbor

1. Na pripojenie pomocou certifikátu X.509 budete potrebovať názov hostiteľa služby IoT Hub a certifikát X.509. Najprv vytvorte premennú obsahujúcu názov hostiteľa pridaním nasledujúceho kódu pred vytvorením klienta zariadenia:

    ```python
    host_name = "<host_name>"
    ```

    Nahraďte `<host_name>` názvom hostiteľa vášho IoT Hubu. Nájdete ho v časti `HostName` v časti `connection_string`. Bude to názov vášho IoT Hubu s koncovkou `.azure-devices.net`

1. Pod týmto kódom deklarujte premennú s ID zariadenia:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Budete potrebovať inštanciu triedy `X509` triedy obsahujúcej súbory X.509. Pridajte `X509` do zoznamu tried importovaných z modulu `azure.iot.device` modul:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Vytvorte inštanciu triedy `X509` pomocou súborov s certifikátom a kľúčom pridaním tohto kódu pod deklaráciu `host_name` deklarácie:

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Tým sa vytvorí trieda `X509` pomocou súborov `soil-moisture-sensor-x509-cert.pem` a `soil-moisture-sensor-x509-key.pem` vytvorených predtým.

1. Nahraďte riadok kódu, ktorý vytvára `device_client` z pripájacieho reťazca, nasledujúcim kódom:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Tým sa pripojíte pomocou certifikátu X.509 namiesto pripájacieho reťazca.
    
1. Odstráňte riadok s premennou `connection_string` premennou.

1. Spustite svoj kód. Sledujte správy odosielané do služby IoT Hub a ako predtým odosielajte požiadavky na priame metódy. Uvidíte, ako sa zariadenie pripája a odosiela hodnoty vlhkosti pôdy, ako aj prijíma požiadavky na priame metódy.

> 💁 Tento kód nájdete v priečinku [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) alebo [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) priečinku.

😀 Program snímača vlhkosti pôdy je pripojený k vášmu IoT Hubu pomocou certifikátu X.509!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->