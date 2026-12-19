# Geozóny

![Náčrtový přehled této lekce](../../../../../translated_images/cs/lesson-14.63980c5150ae3c15.webp)

> Náčrt vytvořila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte větší verzi.

Toto video přináší přehled geozón a jejich použití v Azure Maps. Těmto tématům se budeme věnovat v této lekci:

[![Geofencing s Azure Maps v pořadu Microsoft Developer IoT](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Kliknutím na obrázek výše přehrajete video

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Úvod

V posledních 3 lekcích jste pomocí IoT sledovali nákladní vozy převážející vaši úrodu z farmy do zpracovatelského střediska. Zachytili jste data GPS, odeslali je do cloudu k uložení a zobrazili je na mapě. Dalším krokem ke zvýšení efektivity dodavatelského řetězce je dostávat upozornění, když se nákladní vůz blíží ke zpracovatelskému středisku, aby se pracovníci potřební k vykládce mohli připravit s vysokozdvižnými vozíky a dalším vybavením ještě před příjezdem vozidla. Díky tomu mohou náklad rychle vyložit a vy nemusíte platit za čekání nákladního vozu a řidiče.

V této lekci se seznámíte s geozónami – vymezenými geografickými oblastmi, například oblastí, do které lze dojet do 2 minut od zpracovatelského střediska – a zjistíte, jak ověřit, zda se souřadnice GPS nacházejí uvnitř, nebo vně geozóny. Díky tomu poznáte, zda váš snímač GPS do oblasti dorazil, nebo ji opustil.

V této lekci se budeme věnovat těmto tématům:

* [Co jsou geozóny](#what-are-geofences)
* [Definování geozóny](#defining-a-geofence)
* [Ověření bodů vůči geozóně](#testing-points-against-a-geofence)
* [Použití geozón v bezserverovém kódu](#use-geofences-from-serverless-code)

> 🗑 Toto je poslední lekce v tomto projektu, takže po jejím dokončení a splnění úkolu nezapomeňte odstranit cloudové služby. K dokončení úkolu je budete potřebovat, proto ho nejprve dokončete.
>
> V případě potřeby postupujte podle pokynů v příručce [k vyčištění projektu](../../../clean-up.md) .

## Co jsou geozóny

Geozóna je virtuální hranice skutečné geografické oblasti. Může mít podobu kružnice určené bodem a poloměrem (například kružnice o průměru 100 m kolem budovy)nebo mnohoúhelníku pokrývajícího oblast, jako je školní zóna, hranice města nebo areál univerzity či kanceláří.

![Příklady geozón: kruhová geozóna kolem firemního obchodu Microsoft a mnohoúhelníková geozóna kolem západního areálu Microsoftu](../../../../../translated_images/cs/geofence-examples.172fbc534665769f.webp)

> 💁 Je možné, že jste geozóny už používali, aniž byste o tom věděli. Pokud jste si v aplikaci Připomínky pro iOS nebo Google Keep nastavili připomenutí podle polohy, použili jste geozónu. Tyto aplikace vytvoří geozónu kolem zadaného místa a upozorní vás, když do ní telefon vstoupí.

Existuje mnoho důvodů, proč byste chtěli vědět, zda se vozidlo nachází uvnitř, nebo vně geozóny:

* Příprava na vykládku – upozornění, že vozidlo dorazilo na místo, umožní pracovníkům připravit se na jeho vyložení a zkrátit dobu čekání. Řidič tak může za den uskutečnit více dodávek a méně čekat.
* Dodržování daňových předpisů – některé země, například Nový Zéland, vybírají silniční daň za dieselová vozidla podle jejich hmotnosti, ale pouze při jízdě po veřejných komunikacích. Pomocí geozón můžete sledovat vzdálenost ujetou po veřejných komunikacích na rozdíl od soukromých cest v areálech, jako jsou farmy nebo těžební oblasti.
* Sledování krádeží – pokud má vozidlo zůstat pouze v určité oblasti, například na farmě, a opustí geozónu, mohlo být odcizeno.
* Dodržování pravidel pro pohyb v areálu – některé části pracoviště, farmy nebo továrny mohou být pro určitá vozidla nepřístupné. Například vozidla převážející umělá hnojiva a pesticidy mohou mít zakázán vjezd na pole, kde se pěstují bioprodukty. Pokud vozidlo vjede do takové geozóny, porušuje pravidla a řidiče lze upozornit.

✅ Napadají vás další způsoby využití geozón?

Azure Maps, služba, kterou jste v minulé lekci použili k vizualizaci dat GPS, umožňuje definovat geozóny a následně ověřit, zda se bod nachází uvnitř, nebo vně geozóny.

## Definování geozóny

Geozóny se definují pomocí GeoJSON stejně jako body přidané do mapy v předchozí lekci. V tomto případě místo toho, aby šlo o `FeatureCollection` z `Point` hodnot, jde o `FeatureCollection` obsahující `Polygon`.

```json
{
   "type": "FeatureCollection",
   "features": [
     {
       "type": "Feature",
       "geometry": {
         "type": "Polygon",
         "coordinates": [
           [
             [
               -122.13393688201903,
               47.63829579223815
             ],
             [
               -122.13389128446579,
               47.63782047131512
             ],
             [
               -122.13240802288054,
               47.63783312249837
             ],
             [
               -122.13238388299942,
               47.63829037035086
             ],
             [
               -122.13393688201903,
               47.63829579223815
             ]
           ]
         ]
       },
       "properties": {
         "geometryId": "1"
       }
     }
   ]
}
```

Každý bod mnohoúhelníku je definován jako dvojice zeměpisné délky a šířky v poli a tyto body jsou uloženy v poli, které je nastaveno jako `coordinates`V objektu `Point` z minulé lekce byl prvek `coordinates` pole obsahující 2 hodnoty, zeměpisnou šířku a délku; u prvku `Polygon` jde o pole polí obsahujících 2 hodnoty, zeměpisnou délku a šířku.

> 💁 Nezapomeňte, že GeoJSON používá pro body `longitude, latitude` , nikoli `latitude, longitude`

Pole souřadnic mnohoúhelníku vždy obsahuje o jednu položku více, než kolik má mnohoúhelník bodů. Poslední položka je stejná jako první, čímž se mnohoúhelník uzavře. Obdélník by například měl 5 bodů.

![Obdélník se souřadnicemi](../../../../../translated_images/cs/polygon-points.302193da381cb415.webp)

Na obrázku výše je obdélník. Souřadnice mnohoúhelníku začínají vlevo nahoře na hodnotě 47,-122, pokračují doprava na 47,-121, potom dolů na 46,-121, dále doleva na 46,-122 a nakonec zpět nahoru do výchozího bodu 47,-122. Mnohoúhelník tak má 5 bodů: levý horní, pravý horní, pravý dolní, levý dolní a znovu levý horní, kterým se uzavírá.

✅ Zkuste vytvořit mnohoúhelník GeoJSON kolem svého domova nebo školy. Použijte nástroj, jako je [GeoJSON.io](https://geojson.io/).

### Úkol – definování geozóny

Abyste mohli geozónu používat v Azure Maps, musíte ji nejprve nahrát do svého účtu Azure Maps. Po nahrání získáte jedinečné ID, které můžete použít k ověření bodu vůči geozóně. K nahrání geozón do Azure Maps je třeba použít webové rozhraní API Maps. Volání webového rozhraní API Azure Maps můžete provést pomocí nástroje [curl](https://curl.se).

> 🎓 Curl je nástroj příkazového řádku pro odesílání požadavků webovým koncovým bodům

1. Pokud používáte Linux, macOS nebo novější verzi Windows 10, pravděpodobně už máte curl nainstalovaný. Ověřte to spuštěním následujícího příkazu v terminálu nebo příkazovém řádku:

    ```sh
    curl --version
    ```

    Pokud se nezobrazí informace o verzi curl, budete si ho muset nainstalovat ze stránky [pro stažení curl](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Vytvořte soubor GeoJSON obsahující mnohoúhelník. Budete ho testovat pomocí snímače GPS, proto vytvořte mnohoúhelník kolem své aktuální polohy. Můžete ho vytvořit ručně úpravou výše uvedeného příkladu GeoJSON nebo použít nástroj, jako je [GeoJSON.io](https://geojson.io/).

    GeoJSON musí obsahovat prvek `FeatureCollection`obsahující prvek `Feature` s prvkem `geometry` typu `Polygon`.

    Je **NUTNÉ** také přidat prvek `properties` na stejné úrovni jako prvek `geometry` a ten musí obsahovat prvek `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Pokud použijete [GeoJSON.io](https://geojson.io/), budete muset tuto položku ručně přidat do prázdného prvku `properties` buď po stažení souboru JSON, nebo v editoru JSON v aplikaci.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Uložte tento soubor jako `geofence.json`a v terminálu nebo konzoli přejděte do umístění, kam jste ho uložili.

1. Spuštěním následujícího příkazu curl vytvořte geozónu:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    V adrese URL nahraďte `<subscription_key>` klíčem API svého účtu Azure Maps.

    The URL is used to upload map data via the `https://atlas.microsoft.com/mapData/upload` API. The call includes an `api-version` parameter to specify which Azure Maps API to use, this is to allow the API to change over time but maintain backwards compatibility. The data format that is uploaded is set to `geojson`.

    This will run the POST request to the upload API and return a list of response headers which includes a header called `location`

    ```output
    content-type: application/json
    location: https://us.atlas.microsoft.com/mapData/operations/1560ced6-3a80-46f2-84b2-5b1531820eab?api-version=1.0
    x-ms-azuremaps-region: West US 2
    x-content-type-options: nosniff
    strict-transport-security: max-age=31536000; includeSubDomains
    x-cache: CONFIG_NOCACHE
    date: Sat, 22 May 2021 21:34:57 GMT
    content-length: 0
    ```

    > 🎓 Při volání webového koncového bodu můžete předat parametry tak, že k volání přidáte `?` a za něj uvedete dvojice klíč-hodnota, například `key=value`, přičemž jednotlivé dvojice klíč-hodnota oddělíte znakem `&`.

1. Azure Maps požadavek nezpracuje okamžitě, takže je třeba ověřit, zda bylo nahrávání dokončeno, a to pomocí adresy URL uvedené v hlavičce `location` . Na tuto adresu odešlete požadavek GET a zjistěte stav. Na konec adresy `location` URL je třeba přidat `&subscription-key=<subscription_key>` a nahradit `<subscription_key>` klíčem API svého účtu Azure Maps. Spusťte následující příkaz:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Nahraďte `<location>` hodnotou hlavičky `location` a `<subscription_key>` klíčem API svého účtu Azure Maps.

1. Zkontrolujte hodnotu `status` v odpovědi. Pokud není `Succeeded`, počkejte minutu a zkuste to znovu.

1. Jakmile bude stav `Succeeded`, podívejte se na `resourceLocation` z odpovědi. Obsahuje podrobnosti o jedinečném ID (známém jako UDID) objektu GeoJSON. UDID je hodnota za `metadata/`, bez samotného `api-version`. Pokud například `resourceLocation` mělo hodnotu:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    Pak by UDID bylo `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Ověření bodů vůči geozóně

Po nahrání mnohoúhelníku do Azure Maps můžete ověřit, zda se bod nachází uvnitř, nebo vně geozóny. Provedete to odesláním požadavku webovému rozhraní API, ve kterém předáte UDID geozóny a zeměpisnou šířku a délku testovaného bodu.

Při tomto požadavku můžete předat také hodnotu nazvanou `searchBuffer`. Ta určuje, jak přesné mají být výsledky vrácené rozhraním Maps API. Důvodem je, že GPS není dokonale přesné a poloha se někdy může lišit o několik metrů i více. Výchozí hodnota vyhledávacího pásma je 50 m, lze ji však nastavit na hodnotu od 0 m do 500 m.

Jednou z částí výsledku vráceného voláním API je `distance` vzdálenost k nejbližšímu bodu na hranici geozóny. Pokud se bod nachází vně geozóny, je hodnota kladná; pokud uvnitř, je záporná. Je-li tato vzdálenost menší než vyhledávací pásmo, vrátí se skutečná vzdálenost v metrech. Jinak je hodnota 999 nebo -999. Hodnota 999 znamená, že bod leží vně geozóny dále než ve vzdálenosti vyhledávacího pásma; hodnota -999 znamená, že leží uvnitř geozóny dále než ve vzdálenosti vyhledávacího pásma.

![Geozóna s vyhledávacím pásmem 50 m kolem ní](../../../../../translated_images/cs/search-buffer-and-distance.e6a79af3898183c7.webp)

Na obrázku výše má geozóna vyhledávací pásmo 50 m.

* Bod ve středu geozóny, tedy hluboko uvnitř vyhledávacího pásma, má vzdálenost **-999**
* Bod ležící daleko za hranicí vyhledávacího pásma má vzdálenost **999**
* Bod uvnitř geozóny a zároveň ve vyhledávacím pásmu, 6 m od hranice geozóny, má vzdálenost **6 m**
* Bod vně geozóny, ale ve vyhledávacím pásmu, 39 m od hranice geozóny, má vzdálenost **39 m**

Při rozhodování na základě polohy vozidla je důležité znát vzdálenost od hranice geozóny a kombinovat tyto informace s dalšími údaji, například s dalšími měřeními GPS, rychlostí a daty o silnicích.

Představte si například, že měření GPS ukazují, že vozidlo jede po silnici, která vede podél geozóny. Pokud je jedna hodnota GPS nepřesná a umístí vozidlo dovnitř geozóny, přestože do ní nevede žádná cesta pro vozidla, lze tuto hodnotu ignorovat.

![Trasa GPS zobrazující vozidlo projíždějící kolem kampusu Microsoftu po dálnici 520, se záznamy GPS podél silnice kromě jednoho v areálu, uvnitř geofence](../../../../../translated_images/cs/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

Na obrázku výše je geofence přes část kampusu Microsoftu. Červená čára znázorňuje nákladní vůz jedoucí po dálnici 520, kruhy označují záznamy GPS. Většina z nich je přesná a leží podél dálnice 520, jeden nepřesný záznam se nachází uvnitř geofence. Tento záznam nemůže být správný – nejsou tu žádné silnice, po kterých by nákladní vůz mohl náhle odbočit z dálnice 520 do areálu a pak se vrátit na dálnici 520. Kód, který tuto geofence kontroluje, bude muset před zpracováním výsledků testu geofence zohlednit předchozí záznamy.

✅ Jaká další data byste potřebovali zkontrolovat, abyste zjistili, zda lze záznam GPS považovat za správný?

### Úloha – testování bodů vůči geofence

1. Nejprve sestavte adresu URL pro dotaz webového rozhraní API. Formát je:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Nahraďte `<subscription_key>` klíčem API pro váš účet Azure Maps.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Pomocí curl odešlete na tuto adresu URL požadavek GET:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Pokud obdržíte kód odpovědi `BadRequest`, s chybou:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > pak ve vašem GeoJSON chybí oddíl `properties` s položkou `geometryId`. Budete muset GeoJSON opravit a pak zopakovat výše uvedené kroky, znovu ho nahrát a získat nové UDID.

1. Odpověď bude obsahovat seznam `geometries`, jednu pro každý mnohoúhelník definovaný v GeoJSON použitém k vytvoření geofence. Každá geometrie má 3 důležitá pole, `distance`, `nearestLat` a `nearestLon`.

    ```output
    {
        "geometries": [
            {
                "deviceId": "gps-sensor",
                "udId": "7c3776eb-da87-4c52-ae83-caadf980323a",
                "geometryId": "1",
                "distance": 999.0,
                "nearestLat": 47.645875,
                "nearestLon": -122.142713
            }
        ],
        "expiredGeofenceGeometryId": [],
        "invalidPeriodGeofenceGeometryId": []
    }
    ```

    * `nearestLat` a `nearestLon` jsou zeměpisná šířka a délka bodu na hranici geofence, který je nejblíže testované poloze.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Opakujte tento postup několikrát pro polohy uvnitř i vně geofence.

## Použití geofence v bezserverovém kódu

Do aplikace Functions teď můžete přidat nový trigger a testovat data událostí GPS z IoT Hubu vůči geofence.

### Skupiny příjemců

Jak si jistě pamatujete z předchozích lekcí, IoT Hub umožňuje znovu přehrát události, které hub přijal, ale které nebyly zpracovány. Co se ale stane, když se připojí více triggerů? Jak pozná, který z nich zpracoval které události?

Odpověď zní, že to nedokáže! Místo toho můžete definovat několik samostatných připojení pro čtení událostí a každé z nich může spravovat opakované přehrání nepřečtených zpráv. Tato připojení se nazývají *skupiny příjemců*. Při připojení ke koncovému bodu můžete určit, ke které skupině příjemců se chcete připojit. Každá součást aplikace se připojí k jiné skupině příjemců

![Jeden IoT Hub se 3 skupinami příjemců, které distribuují stejné zprávy do 3 různých aplikací Functions](../../../../../translated_images/cs/consumer-groups.a3262e26fc27ba20.webp)

Teoreticky se ke každé skupině příjemců může připojit až 5 aplikací a všechny budou dostávat příchozí zprávy. Doporučuje se, aby ke každé skupině příjemců měla přístup pouze jedna aplikace. Předejdete tak duplicitnímu zpracování zpráv a zajistíte, že se po restartování správně zpracují všechny zprávy ve frontě. Pokud byste například spustili aplikaci Functions místně a zároveň ji provozovali v cloudu, zprávy by zpracovávaly obě aplikace, což by vedlo k duplicitním objektům blob uloženým v účtu úložiště.

Pokud se podíváte do souboru `function.json` pro trigger IoT Hubu, který jste vytvořili v dřívější lekci, uvidíte skupinu příjemců v části vazby triggeru event hubu:

```json
"consumerGroup": "$Default"
```

Když vytvoříte IoT Hub, ve výchozím nastavení získáte `$Default` skupinu příjemců. Pokud chcete přidat další trigger, můžete ho přidat pomocí nové skupiny příjemců.

> 💁 V této lekci použijete k testování geofence jinou funkci, než jaká se používá k ukládání dat GPS. Ukážeme si tak použití skupin příjemců a oddělení kódu, aby se snáze četl a chápal. V produkční aplikaci můžete její architekturu navrhnout mnoha způsoby – umístit obě činnosti do jedné funkce, použít trigger účtu úložiště ke spuštění funkce, která geofence ověří, nebo použít více funkcí. Neexistuje jediný „správný způsob“; záleží na zbytku aplikace a vašich potřebách.

### Úloha – vytvoření nové skupiny příjemců

1. Spuštěním následujícího příkazu vytvořte pro svůj IoT Hub novou skupinu příjemců s názvem `geofence` :

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvem, který jste použili pro svůj IoT Hub.

1. Pokud chcete zobrazit všechny skupiny příjemců pro IoT Hub, spusťte následující příkaz:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvem, který jste použili pro svůj IoT Hub. Zobrazí se tak všechny skupiny příjemců.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Když jste v dřívější lekci spustili monitor událostí IoT Hubu, připojil se ke skupině příjemců `$Default` . Proto nelze současně spustit monitor událostí a trigger událostí. Pokud chcete spustit obojí, můžete pro všechny aplikace Functions použít jiné skupiny příjemců a skupinu `$Default` ponechat monitoru událostí.

### Úloha – vytvoření nového triggeru IoT Hubu

1. Přidejte do aplikace Functions nový trigger událostí IoT Hubu `gps-trigger` , kterou jste vytvořili v dřívější lekci. Tuto funkci pojmenujte `geofence-trigger`.

    > ⚠️ V případě potřeby si můžete projít [pokyny k vytvoření triggeru událostí IoT Hubu z projektu 2, lekce 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Nakonfigurujte připojovací řetězec IoT Hubu v souboru `function.json` . Hodnota `local.settings.json` se sdílí mezi všemi triggery v aplikaci Functions.

1. Aktualizujte hodnotu položky `consumerGroup` v souboru `function.json` tak, aby odkazovala na novou `geofence` skupinu příjemců:

    ```json
    "consumerGroup": "geofence"
    ```

1. V tomto triggeru budete muset použít klíč předplatného svého účtu Azure Maps, proto přidejte do souboru `local.settings.json` novou položku s názvem `MAPS_KEY`.

1. Spusťte aplikaci Functions a ověřte, že se připojuje a zpracovává zprávy. Spustí se také `iot-hub-trigger` z dřívější lekce a nahraje objekty blob do úložiště.

    > Chcete-li zabránit duplicitním záznamům GPS v úložišti blobů, můžete zastavit aplikaci Functions spuštěnou v cloudu. Provedete to následujícím příkazem:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Nahraďte `<functions_app_name>` názvem, který jste použili pro svou aplikaci Functions.
    >
    > Později ji můžete znovu spustit následujícím příkazem:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Nahraďte `<functions_app_name>` názvem, který jste použili pro svou aplikaci Functions.

### Úloha – testování geofence z triggeru

Dříve v této lekci jste pomocí curl zadali dotaz na geofence a zjistili, zda se bod nachází uvnitř, nebo vně. Podobný webový požadavek můžete vytvořit i přímo ve svém triggeru.

1. K zadání dotazu na geofence potřebujete její UDID. Přidejte do souboru `local.settings.json` novou položku s názvem `GEOFENCE_UDID` a nastavte její hodnotu.

1. Otevřete soubor `__init__.py` z nového triggeru `geofence-trigger` .

1. Na začátek souboru přidejte následující import:

    ```python
    import json
    import os
    import requests
    ```

    Balíček `requests` umožňuje provádět volání webového rozhraní API. Azure Maps nemá sadu SDK pro Python, takže pro jeho použití z kódu Pythonu musíte provádět volání webového rozhraní API.

1. Na začátek metody `main` přidejte následující 2 řádky, které načtou klíč předplatného Maps:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. Uvnitř smyčky `for event in events` přidejte následující kód, který z každé události získá zeměpisnou šířku a délku:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Tento kód převede JSON z těla události na slovník a pak z něj získá hodnoty `lat` a `lon` z pole `gps` .

1. Při použití `requests`, namísto sestavování dlouhé adresy URL jako pomocí curl můžete použít pouze část s adresou URL a předat parametry jako slovník. Přidejte následující kód, který definuje adresu URL pro volání a nastaví parametry:

    ```python
    url = 'https://atlas.microsoft.com/spatial/geofence/json'

    params = {
        'api-version': 1.0,
        'deviceId': 'gps-sensor',
        'subscription-key': maps_key,
        'udid' : geofence_udid,
        'lat' : lat,
        'lon' : lon
    }
    ```

    Položky ve slovníku `params` budou odpovídat dvojicím klíč–hodnota, které jste použili při volání webového rozhraní API přes curl.

1. Přidejte následující řádky kódu pro volání webového rozhraní API:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Tento kód zavolá adresu URL s parametry a získá objekt odpovědi.

1. Pod tento kód přidejte následující:

    ```python
    distance = response_body['geometries'][0]['distance']

    if distance == 999:
        logging.info('Point is outside geofence')
    elif distance > 0:
        logging.info(f'Point is just outside geofence by a distance of {distance}m')
    elif distance == -999:
        logging.info(f'Point is inside geofence')
    else:
        logging.info(f'Point is just inside geofence by a distance of {distance}m')
    ```

    Tento kód předpokládá jednu geometrii a z ní získá vzdálenost. Poté zaznamená různé zprávy podle vzdálenosti.

1. Spusťte tento kód. Ve výstupu protokolování uvidíte, zda jsou souřadnice GPS uvnitř, nebo vně geofence, a pokud je bod ve vzdálenosti do 50 m, zobrazí se i vzdálenost. Vyzkoušejte tento kód s různými geofence podle polohy vašeho senzoru GPS a zkuste senzor přesunout (například připojený k Wi-Fi mobilního telefonu, případně použijte jiné souřadnice virtuálního zařízení IoT) a sledujte, jak se výsledek změní.

1. Až budete připraveni, nasaďte tento kód do aplikace Functions v cloudu. Nezapomeňte nasadit nová nastavení aplikace.

    > ⚠️ V případě potřeby si můžete projít [pokyny k nahrání nastavení aplikace z projektu 2, lekce 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ V případě potřeby si můžete projít [pokyny k nasazení aplikace Functions z projektu 2, lekce 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Tento kód najdete ve složce [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 Výzva

V této lekci jste přidali jednu geofence pomocí souboru GeoJSON s jediným mnohoúhelníkem. Můžete nahrát více mnohoúhelníků najednou, pokud mají různé `geometryId` hodnoty v oddílu `properties` .

Zkuste nahrát soubor GeoJSON s více mnohoúhelníky a upravte kód tak, aby zjistil, ke kterému mnohoúhelníku jsou souřadnice GPS nejblíže nebo ve kterém se nacházejí.

## Kvíz po lekci

[Kvíz po lekci](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Opakování a samostudium

* Přečtěte si více o geofence a některých možnostech jejich využití na stránce [Geofencing na Wikipedii](https://en.wikipedia.org/wiki/Geo-fence).
* Přečtěte si více o rozhraní API Azure Maps pro geofencing v dokumentaci [Microsoft Azure Maps Spatial – získání geofence](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Přečtěte si více o skupinách příjemců v dokumentaci [Funkce a terminologie v Azure Event Hubs – příjemci událostí na webu Microsoft Docs](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Zadání

[Odesílání oznámení pomocí Twilio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->