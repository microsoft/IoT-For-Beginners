# Hifadhi data ya eneo

![Muhtasari wa sketchnote wa somo hili](../../../../../translated_images/sw/lesson-12.ca7f53039712a3ec.webp)

> Sketchnote imetengenezwa na [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili kuona toleo kubwa zaidi.

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Utangulizi

Katika somo lililopita, ulijifunza jinsi ya kutumia kihisi cha GPS kunasa data ya eneo. Ili kutumia data hii kuonyesha eneo la lori lililobeba chakula na safari yake, data hiyo inahitaji kutumwa kwenye huduma ya IoT kwenye wingu, kisha ihifadhiwe mahali fulani.

Katika somo hili utajifunza kuhusu njia mbalimbali za kuhifadhi data ya IoT, na jinsi ya kuhifadhi data kutoka kwenye huduma yako ya IoT kwa kutumia msimbo usiohitaji seva.

Katika somo hili tutashughulikia:

* [Data yenye muundo na isiyo na muundo](#structured-and-unstructured-data)
* [Tuma data ya GPS kwenye IoT Hub](#send-gps-data-to-an-iot-hub)
* [Njia moto, vuguvugu na baridi](#hot-warm-and-cold-paths)
* [Shughulikia matukio ya GPS kwa kutumia msimbo usiohitaji seva](#handle-gps-events-using-serverless-code)
* [Akaunti za Hifadhi za Azure](#azure-storage-accounts)
* [Unganisha msimbo wako usiohitaji seva kwenye hifadhi](#connect-your-serverless-code-to-storage)

## Data yenye muundo na isiyo na muundo

Mifumo ya kompyuta hushughulikia data, na data hii huja katika maumbo na ukubwa mbalimbali. Inaweza kuwa namba moja, kiasi kikubwa cha maandishi, video na picha, au data ya IoT. Kwa kawaida, data inaweza kugawanywa katika makundi mawili— *yenye muundo* data na *isiyo na muundo* data.

* **Data yenye muundo** ni data yenye muundo uliofafanuliwa vizuri na usiobadilika, ambayo kwa kawaida hupangwa katika majedwali yenye uhusiano. Mfano mmoja ni taarifa za mtu, zikiwemo jina, tarehe ya kuzaliwa na anwani yake.

* **Data isiyo na muundo** ni data isiyo na muundo uliofafanuliwa vizuri na usiobadilika, ikijumuisha data ambayo muundo wake unaweza kubadilika mara kwa mara. Mfano mmoja ni hati kama maandishi au lahajedwali.

✅ Fanya utafiti: Je, unaweza kufikiria mifano mingine ya data yenye muundo na isiyo na muundo?

> 💁 Pia kuna data yenye muundo nusu, ambayo ina muundo lakini haifai katika majedwali ya data yasiyobadilika

Kwa kawaida, data ya IoT huchukuliwa kuwa data isiyo na muundo.

Fikiria unaongeza vifaa vya IoT kwenye kundi la magari ya shamba kubwa la kibiashara. Huenda ukataka kutumia vifaa tofauti kwa aina tofauti za magari. Kwa mfano:

* Kwa magari ya shambani kama matrekta, utahitaji data ya GPS ili kuhakikisha yanafanya kazi kwenye mashamba yanayofaa
* Kwa malori ya kusafirisha chakula hadi kwenye maghala, utahitaji data ya GPS pamoja na data ya kasi na mchapuko ili kuhakikisha dereva anaendesha kwa usalama, na utambulisho wa dereva pamoja na data ya kuanza/na kusimama ili kuhakikisha dereva anatii sheria za eneo kuhusu saa za kazi
* Kwa malori yenye friji, utahitaji pia data ya halijoto ili kuhakikisha chakula hakipati joto au baridi kupita kiasi na kuharibika njiani

Data hii inaweza kubadilika kila mara. Kwa mfano, ikiwa kifaa cha IoT kiko kwenye kabini ya lori, data kinachotuma inaweza kubadilika kadiri trela inavyobadilishwa; kwa mfano, kutuma data ya halijoto tu wakati trela yenye friji inatumiwa.

✅ Ni data gani nyingine ya IoT inaweza kunaswa? Fikiria aina za mizigo ambayo malori yanaweza kubeba, pamoja na data ya matengenezo.

Data hii hutofautiana kati ya magari, lakini yote hutumwa kwenye huduma ileile ya IoT ili kuchakatwa. Huduma ya IoT inahitaji kuwa na uwezo wa kuchakata data hii isiyo na muundo, na kuihifadhi kwa njia inayowezesha kutafutwa au kuchanganuliwa, huku ikikubali miundo tofauti ya data hii.

### Hifadhi ya SQL dhidi ya NoSQL

Hifadhidata ni huduma zinazokuwezesha kuhifadhi na kuuliza data. Hifadhidata zipo za aina mbili—SQL na NoSQL

#### Hifadhidata za SQL

Hifadhidata za kwanza zilikuwa Mifumo ya Usimamizi wa Hifadhidata za Uhusiano (RDBMS), au hifadhidata za uhusiano. Pia hujulikana kama hifadhidata za SQL kutokana na Lugha ya Maswali Iliyoundwa (SQL) inayotumika kuingiliana nazo ili kuongeza, kuondoa, kusasisha au kuuliza data. Hifadhidata hizi zina skima—seti ya majedwali ya data iliyofafanuliwa vizuri, sawa na lahajedwali. Kila jedwali lina safu wima nyingi zenye majina. Unapoingiza data, unaongeza safu mlalo kwenye jedwali, na kuweka thamani kwenye kila safu wima. Hii huweka data katika muundo usiobadilika sana—ingawa unaweza kuacha safu wima tupu, ukitaka kuongeza safu wima mpya lazima ufanye hivyo kwenye hifadhidata, na kujaza thamani za safu mlalo zilizopo. Hifadhidata hizi zina uhusiano, kwa kuwa jedwali moja linaweza kuwa na uhusiano na jingine.

![Hifadhidata ya uhusiano inayoonyesha kitambulisho cha jedwali la Watumiaji kikihusishwa na safu wima ya kitambulisho cha mtumiaji katika jedwali la manunuzi, na kitambulisho cha jedwali la bidhaa kikihusishwa na kitambulisho cha bidhaa katika jedwali la manunuzi](../../../../../translated_images/sw/sql-database.be160f12bfccefd3.webp)

Kwa mfano, ukihifadhi taarifa binafsi za watumiaji kwenye jedwali, utakuwa na aina fulani ya kitambulisho cha kipekee cha ndani kwa kila mtumiaji, kinachotumiwa kwenye safu mlalo ya jedwali lenye jina na anwani ya mtumiaji. Kisha ukitaka kuhifadhi taarifa nyingine kuhusu mtumiaji huyo, kama vile manunuzi yake, kwenye jedwali jingine, utakuwa na safu wima moja kwenye jedwali jipya ya kitambulisho cha mtumiaji huyo. Unapotafuta mtumiaji, unaweza kutumia kitambulisho chake kupata taarifa zake binafsi kutoka kwenye jedwali moja, na manunuzi yake kutoka kwenye jingine.

Hifadhidata za SQL zinafaa sana kwa kuhifadhi data yenye muundo, na pale unapotaka kuhakikisha data inalingana na skima yako.

✅ Ikiwa hujawahi kutumia SQL, chukua muda kusoma kuihusu kwenye [ukurasa wa SQL kwenye Wikipedia](https://wikipedia.org/wiki/SQL).

Baadhi ya hifadhidata za SQL zinazojulikana ni Microsoft SQL Server, MySQL na PostgreSQL.

✅ Fanya utafiti: Soma kuhusu baadhi ya hifadhidata hizi za SQL na uwezo wake.

#### Hifadhidata za NoSQL

Hifadhidata za NoSQL huitwa NoSQL kwa sababu hazina muundo uleule usiobadilika wa hifadhidata za SQL. Pia hujulikana kama hifadhidata za hati kwa kuwa zinaweza kuhifadhi data isiyo na muundo, kama vile hati.

> 💁 Licha ya jina lake, baadhi ya hifadhidata za NoSQL hukuruhusu kutumia SQL kuuliza data.

![Hati zilizopangwa kwenye folda katika hifadhidata ya NoSQL](../../../../../translated_images/sw/noqsl-database.62d24ccf5b73f60d.webp)

Hifadhidata za NoSQL hazina skima iliyofafanuliwa awali inayoweka mipaka ya jinsi data inavyohifadhiwa. Badala yake, unaweza kuingiza data yoyote isiyo na muundo, kwa kawaida kwa kutumia hati za JSON. Hati hizi zinaweza kupangwa kwenye folda, sawa na faili zilizo kwenye kompyuta yako. Kila hati inaweza kuwa na sehemu tofauti na hati nyingine—kwa mfano, ikiwa unahifadhi data ya IoT kutoka kwenye magari ya shambani, baadhi zinaweza kuwa na sehemu za data ya kipima-mchapuko na kasi, na nyingine zikawa na sehemu ya halijoto ndani ya trela. Ukiongeza aina mpya ya lori, kama lile lenye mizani iliyojengewa ndani ya kupima uzito wa mazao yanayobebwa, kifaa chako cha IoT kinaweza kuongeza sehemu hii mpya na data hiyo kuhifadhiwa bila kufanya mabadiliko yoyote kwenye hifadhidata.

Baadhi ya hifadhidata za NoSQL zinazojulikana ni Azure CosmosDB, MongoDB na CouchDB.

✅ Fanya utafiti: Soma kuhusu baadhi ya hifadhidata hizi za NoSQL na uwezo wake.

Katika somo hili, utatumia hifadhi ya NoSQL kuhifadhi data ya IoT.

## Tuma data ya GPS kwenye IoT Hub

Katika somo lililopita, ulinasa data ya GPS kutoka kwenye kihisi cha GPS kilichounganishwa na kifaa chako cha IoT. Ili kuhifadhi data hii ya IoT kwenye wingu, unahitaji kuituma kwenye huduma ya IoT. Kwa mara nyingine, utatumia Azure IoT Hub, huduma ileile ya IoT ya wingu uliyotumia katika mradi uliotangulia.

![Kutuma data ya GPS kutoka kwenye kifaa cha IoT kwenda kwenye IoT Hub](../../../../../translated_images/sw/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Kazi - tuma data ya GPS kwenye IoT Hub

1. Unda IoT Hub mpya ukitumia kiwango cha bila malipo.

    > ⚠️ Unaweza kurejelea [maelekezo ya kuunda IoT Hub kutoka mradi wa 2, somo la 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) ikihitajika.

    Ipe Kikundi kipya cha Rasilimali jina `gps-sensor`, na IoT Hub mpya jina la kipekee kulingana na `gps-sensor`, kama vile `gps-sensor-<your name>`.

    > 💁 Ikiwa bado unayo IoT Hub yako ya mradi uliotangulia, unaweza kuitumia tena. Kumbuka kutumia jina la IoT Hub hii na Kikundi cha Rasilimali ilichomo unapounda huduma nyingine.

1. Ongeza kifaa kipya kwenye IoT Hub. Kiite kifaa hiki `gps-sensor`. Pata mfuatano wa muunganisho wa kifaa hicho.

1. Sasisha msimbo wa kifaa chako ili kutuma data ya GPS kwenye IoT Hub mpya kwa kutumia mfuatano wa muunganisho wa kifaa kutoka hatua iliyotangulia.

    > ⚠️ Unaweza kurejelea [maelekezo ya kuunganisha kifaa chako kwenye IoT kutoka mradi wa 2, somo la 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) ikihitajika.

1. Unapotuma data ya GPS, itume kama JSON katika muundo ufuatao:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Tuma data ya GPS kila dakika ili usitumie mgao wako wa kila siku wa ujumbe wote.

Ikiwa unatumia Wio Terminal, kumbuka kuongeza maktaba zote zinazohitajika, na kuweka saa kwa kutumia seva ya NTP. Msimbo wako pia utahitaji kuhakikisha kuwa umesoma data yote kutoka kwenye mlango wa mfululizo kabla ya kutuma eneo la GPS, kwa kutumia msimbo uliopo kutoka somo lililopita. Tumia msimbo ufuatao kuunda hati ya JSON:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Ikiwa unatumia kifaa pepe cha IoT, kumbuka kusakinisha maktaba zote zinazohitajika kwa kutumia mazingira pepe.

Kwa Raspberry Pi na kifaa pepe cha IoT, tumia msimbo uliopo kutoka somo lililopita kupata thamani za latitudo na longitudo, kisha uzitume katika muundo sahihi wa JSON kwa kutumia msimbo ufuatao:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Unaweza kupata msimbo huu kwenye folda ya [msimbo/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [msimbo/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) au [msimbo/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Endesha msimbo wa kifaa chako na uhakikishe kuwa ujumbe unatiririka kwenda kwenye IoT Hub kwa kutumia amri ya `az iot hub monitor-events` CLI.

## Njia moto, vuguvugu na baridi

Data inayotiririka kutoka kwenye kifaa cha IoT kwenda kwenye wingu haichakatwi kila mara kwa wakati halisi. Baadhi ya data inahitaji kuchakatwa kwa wakati halisi, data nyingine inaweza kuchakatwa muda mfupi baadaye, na data nyingine inaweza kuchakatwa baadaye zaidi. Mtiririko wa data kwenda kwenye huduma tofauti zinazoichakata kwa nyakati tofauti huitwa njia moto, vuguvugu na baridi.

### Njia moto

Njia moto inahusu data inayohitaji kuchakatwa kwa wakati halisi au karibu na wakati halisi. Ungetumia data ya njia moto kwa arifa, kama vile kupokea arifa gari linapokaribia kituo cha kuhifadhia bidhaa, au halijoto ya lori lenye friji inapokuwa juu mno.

Ili kutumia data ya njia moto, msimbo wako ungejibu matukio mara tu yanapopokelewa na huduma zako za wingu.

### Njia vuguvugu

Njia vuguvugu inahusu data inayoweza kuchakatwa muda mfupi baada ya kupokelewa, kwa mfano kwa ajili ya ripoti au uchanganuzi wa muda mfupi. Ungetumia data ya njia vuguvugu kutengeneza ripoti za kila siku kuhusu umbali wa magari, kwa kutumia data iliyokusanywa siku iliyotangulia.

Data ya njia vuguvugu huhifadhiwa baada ya kupokelewa na huduma ya wingu, ndani ya aina fulani ya hifadhi inayoweza kufikiwa haraka.

### Njia baridi

Njia baridi inahusu data ya kihistoria, inayohifadhiwa kwa muda mrefu ili ichakatwe inapohitajika. Kwa mfano, unaweza kutumia njia baridi kupata ripoti za umbali wa magari kwa mwaka, au kuchanganua njia ili kupata njia bora zaidi ya kupunguza gharama za mafuta.

Data ya njia baridi huhifadhiwa kwenye maghala ya data—hifadhidata zilizoundwa kuhifadhi kiasi kikubwa cha data ambacho hakitabadilika kamwe na kinachoweza kuulizwa maswali kwa haraka na kwa urahisi. Kwa kawaida, utakuwa na kazi ya kawaida katika programu yako ya wingu itakayoendeshwa kwa wakati maalumu kila siku, wiki au mwezi, ili kuhamisha data kutoka kwenye hifadhi ya njia vuguvugu hadi kwenye ghala la data.

✅ Fikiria data uliyonasa kufikia sasa katika masomo haya. Je, ni data ya njia moto, vuguvugu au baridi?

## Shughulikia matukio ya GPS kwa kutumia msimbo usiohitaji seva

Mara data inapoanza kutiririka kwenye IoT Hub yako, unaweza kuandika msimbo usiohitaji seva ili kusikiliza matukio yanayochapishwa kwenye sehemu ya mwisho inayooana na Event Hub. Hii ndiyo njia vuguvugu—data hii itahifadhiwa na kutumiwa katika somo lijalo kutengeneza ripoti ya safari.

![Kutuma data ya GPS kutoka kwenye kifaa cha IoT kwenda kwenye IoT Hub, kisha kwenda kwenye Azure Functions kupitia kichochezi cha event hub](../../../../../translated_images/sw/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Kazi - shughulikia matukio ya GPS kwa kutumia msimbo usiohitaji seva

1. Unda programu ya Azure Functions kwa kutumia Azure Functions CLI. Tumia mazingira ya uendeshaji ya Python, na uiunde kwenye folda inayoitwa `gps-trigger`, na utumie jina hilohilo kama jina la mradi wa Functions App. Hakikisha unaunda mazingira pepe ya kutumia kwa hili.

    > ⚠️ Unaweza kurejelea [maelekezo ya kuunda Mradi wa Azure Functions kutoka mradi wa 2, somo la 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) ikihitajika.

1. Ongeza kichochezi cha tukio cha IoT Hub kinachotumia sehemu ya mwisho ya IoT Hub inayoendana na Event Hub.

    > ⚠️ Unaweza kurejelea [maelekezo ya kuunda kichochezi cha tukio cha IoT Hub kutoka mradi wa 2, somo la 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) ikihitajika.

1. Weka mfuatano wa muunganisho wa sehemu ya mwisho inayoendana na Event Hub kwenye faili ya `local.settings.json` , na utumie ufunguo wa ingizo hilo katika faili ya `function.json` .

1. Tumia programu ya Azurite kama kiigaji cha hifadhi cha ndani

1. Endesha programu yako ya functions ili kuhakikisha inapokea matukio kutoka kwenye kifaa chako cha GPS. Hakikisha kifaa chako cha IoT pia kinafanya kazi na kutuma data ya GPS.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Akaunti za Hifadhi ya Azure

![Nembo ya Hifadhi ya Azure](../../../../../translated_images/sw/azure-storage-logo.605c0f602c640d48.webp)

Akaunti za Hifadhi ya Azure ni huduma ya hifadhi ya matumizi ya jumla inayoweza kuhifadhi data kwa njia mbalimbali. Unaweza kuhifadhi data kama blobs, kwenye foleni, kwenye majedwali au kama faili, na yote kwa wakati mmoja.

### Hifadhi ya blob

Neno *Blob* humaanisha vitu vikubwa vya data ya mfumo jozi, lakini limekuwa neno linalotumika kwa data yoyote isiyo na muundo. Unaweza kuhifadhi data yoyote kwenye hifadhi ya blob, kuanzia hati za JSON zenye data ya IoT hadi faili za picha na video. Hifadhi ya blob ina dhana ya *kontena*, yanayoitwa ndoo, ambamo unaweza kuhifadhi data, sawa na majedwali katika hifadhidata ya uhusiano. Kontena hizi zinaweza kuwa na folda moja au zaidi za kuhifadhi blobs, na kila folda inaweza kuwa na folda nyingine, sawa na jinsi faili zinavyohifadhiwa kwenye diski kuu ya kompyuta yako.

Katika somo hili utatumia hifadhi ya blob kuhifadhi data ya IoT.

✅ Fanya utafiti: Soma kuhusu [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Hifadhi ya jedwali

Hifadhi ya jedwali hukuwezesha kuhifadhi data yenye muundo nusu. Hifadhi ya jedwali kwa hakika ni hifadhidata ya NoSQL, kwa hiyo haihitaji seti ya majedwali yaliyobainishwa mapema, lakini imeundwa kuhifadhi data katika jedwali moja au zaidi, huku funguo za kipekee zikifafanua kila safu mlalo.

✅ Fanya utafiti: Soma kuhusu [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Hifadhi ya foleni

Hifadhi ya foleni hukuwezesha kuhifadhi ujumbe wenye ukubwa wa hadi KB 64 kwenye foleni. Unaweza kuongeza ujumbe nyuma ya foleni, na kuusoma kutoka mbele. Foleni huhifadhi ujumbe bila kikomo mradi tu nafasi ya hifadhi bado ipo, hivyo ujumbe unaweza kuhifadhiwa kwa muda mrefu na kisha kusomwa unapohitajika. Kwa mfano, ikiwa ungetaka kuendesha kazi ya kila mwezi kuchakata data ya GPS, ungeweza kuiongeza kwenye foleni kila siku kwa mwezi mmoja, kisha mwishoni mwa mwezi uchakate ujumbe wote kutoka kwenye foleni.

✅ Fanya utafiti: Soma kuhusu [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Hifadhi ya faili

Hifadhi ya faili ni hifadhi ya faili kwenye wingu, na programu au vifaa vyovyote vinaweza kuunganisha kwa kutumia itifaki za kawaida za sekta. Unaweza kuandika faili kwenye hifadhi ya faili, kisha kuiweka kama hifadhi ya diski kwenye Kompyuta au Mac yako.

✅ Fanya utafiti: Soma kuhusu [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Unganisha msimbo wako usio na seva na hifadhi

Programu yako ya functions sasa inahitaji kuunganisha kwenye hifadhi ya blob ili kuhifadhi ujumbe kutoka kwa IoT Hub. Kuna njia 2 za kufanya hivi:

* Ndani ya msimbo wa function, unganisha kwenye hifadhi ya blob ukitumia SDK ya Python ya hifadhi ya blob na uandike data kama blobs
* Tumia uunganishaji wa matokeo wa function ili kuunganisha thamani ya kurudishwa ya function na hifadhi ya blob, na blob ihifadhiwe kiotomatiki

Katika somo hili, utatumia SDK ya Python kuona jinsi ya kuingiliana na hifadhi ya blob.

![Kutuma telemetry ya GPS kutoka kwa kifaa cha IoT kwenda IoT Hub, kisha kwenda Azure Functions kupitia kichochezi cha event hub, halafu kuihifadhi kwenye hifadhi ya blob](../../../../../translated_images/sw/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Data itahifadhiwa kama blob ya JSON katika muundo ufuatao:

```json
{
    "device_id": <device_id>,
    "timestamp" : <time>,
    "gps" :
    {
        "lat" : <latitude>,
        "lon" : <longitude>
    }
}
```

### Kazi - unganisha msimbo wako usio na seva na hifadhi

1. Unda akaunti ya Azure Storage. Ipe jina kama vile `gps<your name>`.

    > ⚠️ Unaweza kurejelea [maelekezo ya kuunda akaunti ya hifadhi kutoka mradi wa 2, somo la 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  ikihitajika.

    Ikiwa bado unayo akaunti ya hifadhi kutoka mradi uliopita, unaweza kuitumia tena.

    > 💁 Utaweza kutumia akaunti hiyo hiyo ya hifadhi kupeleka programu yako ya Azure Functions baadaye katika somo hili.

1. Endesha amri ifuatayo ili kupata mfuatano wa muunganisho wa akaunti ya hifadhi:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Badilisha `<storage_name>` kwa jina la akaunti ya hifadhi uliyounda katika hatua iliyotangulia.

1. Ongeza ingizo jipya kwenye faili ya `local.settings.json` kwa ajili ya mfuatano wa muunganisho wa akaunti yako ya hifadhi, ukitumia thamani kutoka hatua iliyotangulia. Ipe jina `STORAGE_CONNECTION_STRING`

1. Ongeza yafuatayo kwenye faili ya `requirements.txt` ili kusakinisha vifurushi vya Azure storage vya Pip:

    ```sh
    azure-storage-blob
    ```

    Sakinisha vifurushi kutoka kwenye faili hii katika mazingira yako pepe.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Katika faili ya `__init__.py` ya `iot-hub-trigger`, ongeza kauli zifuatazo za uingizaji:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    Moduli ya `json` system itatumika kusoma na kuandika JSON, moduli ya `os` system itatumika kusoma mfuatano wa muunganisho, na moduli ya `uuid` system itatumika kutengeneza kitambulisho cha kipekee cha usomaji wa GPS.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Kabla ya mbinu ya `main` , ongeza kitendakazi kisaidizi kifuatacho:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    SDK ya blob ya Python haina mbinu kisaidizi ya kuunda kontena ikiwa halipo. Msimbo huu utapakia mfuatano wa muunganisho kutoka kwenye faili ya `local.settings.json` au (Mipangilio ya Programu baada ya kupeleka kwenye wingu), kisha kuunda `BlobServiceClient` kutoka kwayo ili kuingiliana na akaunti ya hifadhi ya blob. Kisha huzunguka kwenye kontena zote za akaunti ya hifadhi ya blob, ikitafuta lenye jina lililotolewa; likipatikana, hurudisha `ContainerClient` inayoweza kuingiliana na kontena ili kuunda blobs. Lisipopatikana, kontena huundwa na mteja wa kontena jipya hurudishwa.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. Tofauti na ilivyo kwa unyevu wa udongo, kwa msimbo huu tunataka kuhifadhi kila tukio, kwa hiyo ongeza msimbo ufuatao ndani ya kitanzi cha `for event in events:` katika function ya `main` , chini ya kauli ya `logging` :

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Msimbo huu hupata kitambulisho cha kifaa kutoka kwenye metadata ya tukio, kisha hukitumia kuunda jina la blob. Blobs zinaweza kuhifadhiwa kwenye folda, na kitambulisho cha kifaa kitatumika kama jina la folda, ili kila kifaa kiwe na matukio yake yote ya GPS kwenye folda moja. Jina la blob ni folda hii ikifuatiwa na jina la hati, vikitenganishwa kwa kufyeka za mbele, sawa na njia za Linux na macOS (na pia sawa na Windows, ingawa Windows hutumia alama za kufyeka za nyuma). Jina la hati ni kitambulisho cha kipekee kilichozalishwa kwa kutumia moduli ya Python ya `uuid` , na aina ya faili ya `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Ongeza msimbo ufuatao chini ya huu:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Msimbo huu hupata mteja wa kontena kwa kutumia darasa kisaidizi la `get_or_create_container` , kisha hupata kitu cha mteja wa blob kwa kutumia jina la blob. Wateja hawa wa blob wanaweza kurejelea blobs zilizopo au, kama ilivyo hapa, blob mpya.

1. Ongeza msimbo ufuatao baada ya huu:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Hii huunda kiini cha blob kitakachoandikwa kwenye hifadhi ya blob. Ni hati ya JSON iliyo na kitambulisho cha kifaa, muda ambao telemetry ilitumwa kwa IoT Hub, na viwianishi vya GPS kutoka kwenye telemetry hiyo.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Ongeza yafuatayo chini ya msimbo huu:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Msimbo huu huandika kwenye kumbukumbu kwamba blob inakaribia kuandikwa pamoja na maelezo yake, kisha hupakia kiini cha blob kama maudhui ya blob mpya.

1. Endesha programu ya Functions. Utaona blobs zikiandikwa kwa matukio yote ya GPS kwenye matokeo:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Hakikisha huendeshi kifuatiliaji cha matukio cha IoT Hub kwa wakati mmoja.

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Kazi - thibitisha blobs zilizopakiwa

1. Ili kuona blobs zilizoundwa, unaweza kutumia [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), zana ya bila malipo inayokuwezesha kutazama na kudhibiti akaunti zako za hifadhi, au kutumia CLI.

    1. Ili kutumia CLI, kwanza utahitaji ufunguo wa akaunti. Endesha amri ifuatayo ili kupata ufunguo huu:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Badilisha `<storage_name>` kwa jina la akaunti ya hifadhi.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Badilisha `<storage_name>` kwa jina la akaunti ya hifadhi, na `<key1>` kwa thamani ya `key1` uliyonakili katika hatua iliyotangulia.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Pakua mojawapo ya blobs kwa kutumia amri ifuatayo:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Badilisha `<storage_name>` kwa jina la akaunti ya hifadhi, na `<key1>` kwa thamani ya `key1` uliyonakili katika hatua ya awali.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Kazi - peleka programu yako ya Functions kwenye wingu

Kwa kuwa programu yako ya Function sasa inafanya kazi, unaweza kuipeleka kwenye wingu.

1. Unda programu mpya ya Azure Functions ukitumia akaunti ya hifadhi uliyounda awali. Ipe jina kama vile `gps-sensor-` na uongeze kitambulisho cha kipekee mwishoni, kama maneno yoyote ya kubahatisha au jina lako.

    > ⚠️ Unaweza kurejelea [maelekezo ya kuunda programu ya Functions kutoka mradi wa 2, somo la 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) ikihitajika.

1. Pakia thamani za `IOT_HUB_CONNECTION_STRING` na `STORAGE_CONNECTION_STRING` kwenye Mipangilio ya Programu

    > ⚠️ Unaweza kurejelea [maelekezo ya kupakia Mipangilio ya Programu kutoka mradi wa 2, somo la 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) ikihitajika.

1. Peleka programu yako ya Functions ya ndani kwenye wingu.

    > ⚠️ Unaweza kurejelea [maelekezo ya kupeleka programu yako ya Functions kutoka mradi wa 2, somo la 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) ikihitajika.

---

## 🚀 Changamoto

Data ya GPS si sahihi kabisa, na maeneo yanayotambuliwa yanaweza kupotoka kwa mita chache au zaidi, hasa kwenye vichuguu na maeneo yenye majengo marefu.

Fikiria jinsi urambazaji wa satelaiti unavyoweza kukabiliana na hili. Mfumo wako wa urambazaji una data gani inayoweza kuusaidia kufanya utabiri bora zaidi wa ulipo?

## Jaribio la baada ya mhadhara

[Jaribio la baada ya mhadhara](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Mapitio na Kujisomea

* Soma kuhusu data yenye muundo kwenye [ukurasa wa Muundo wa data kwenye Wikipedia](https://wikipedia.org/wiki/Data_model)
* Soma kuhusu data yenye muundo nusu kwenye [ukurasa wa Data yenye muundo nusu kwenye Wikipedia](https://wikipedia.org/wiki/Semi-structured_data)
* Soma kuhusu data isiyo na muundo kwenye [ukurasa wa Data isiyo na muundo kwenye Wikipedia](https://wikipedia.org/wiki/Unstructured_data)
* Soma zaidi kuhusu Hifadhi ya Azure na aina mbalimbali za hifadhi kwenye [nyaraka za Azure Storage](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Kazi

[Chunguza uunganishaji wa functions](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->