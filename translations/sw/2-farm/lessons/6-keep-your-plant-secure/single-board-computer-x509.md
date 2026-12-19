# Tumia cheti cha X.509 katika msimbo wa kifaa chako - Vifaa pepe vya IoT na Raspberry Pi

Katika sehemu hii ya somo, utaunganisha kifaa chako pepe cha IoT au Raspberry Pi kwenye IoT Hub yako ukitumia cheti cha X.509.

## Unganisha kifaa chako kwenye IoT Hub

Hatua inayofuata ni kuunganisha kifaa chako kwenye IoT Hub ukitumia vyeti vya X.509.

### Kazi - unganisha kwenye IoT Hub

1. Nakili faili za ufunguo na cheti kwenye folda iliyo na msimbo wa kifaa chako cha IoT. Ikiwa unatumia Raspberry Pi kupitia VS Code Remote SSH na ukatengeneza funguo kwenye PC au Mac yako, unaweza kuburuta na kudondosha faili hizo kwenye kichunguzi katika VS Code ili kuzinakili.

1. Fungua `app.py` faili

1. Ili kuunganisha kwa kutumia cheti cha X.509, utahitaji jina la mpangishaji la IoT Hub na cheti cha X.509. Anza kwa kuunda kigezo kilicho na jina la mpangishaji kwa kuongeza msimbo ufuatao kabla ya kuunda kiteja cha kifaa:

    ```python
    host_name = "<host_name>"
    ```

    Badilisha `<host_name>` kwa jina la mpangishaji la IoT Hub yako. Unaweza kulipata katika sehemu ya `HostName` katika `connection_string`. Hili litakuwa jina la IoT Hub yako, likiishia na `.azure-devices.net`

1. Chini ya hii, tangaza kigezo chenye kitambulisho cha kifaa:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Utahitaji mfano wa `X509` darasa lenye faili za X.509. Ongeza `X509` kwenye orodha ya madarasa yaliyoingizwa kutoka kwenye `azure.iot.device` moduli:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Unda mfano wa darasa la `X509` ukitumia faili zako za cheti na ufunguo kwa kuongeza msimbo huu chini ya tangazo la `host_name` :

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Hii itaunda darasa la `X509` kwa kutumia faili za `soil-moisture-sensor-x509-cert.pem` na `soil-moisture-sensor-x509-key.pem` zilizoundwa awali.

1. Badilisha mstari wa msimbo unaounda `device_client` kutokana na mfuatano wa muunganisho, kwa ufuatao:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Hii itaunganisha kwa kutumia cheti cha X.509 badala ya mfuatano wa muunganisho.
    
1. Futa mstari wenye kigezo cha `connection_string` .

1. Endesha msimbo wako. Fuatilia ujumbe unaotumwa kwa IoT Hub, na utume maombi ya mbinu za moja kwa moja kama hapo awali. Utaona kifaa kikiunganisha na kutuma vipimo vya unyevu wa udongo, na pia kupokea maombi ya mbinu za moja kwa moja.

> 💁 Unaweza kupata msimbo huu katika folda ya [msimbo/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) au [msimbo/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) .

😀 Programu yako ya kihisi cha unyevu wa udongo imeunganishwa kwenye IoT Hub yako kwa kutumia cheti cha X.509!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->