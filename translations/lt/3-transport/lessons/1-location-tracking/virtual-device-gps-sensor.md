# GPS duomenų skaitymas – virtualioji IoT aparatinė įranga

Šioje pamokos dalyje prie virtualiojo IoT įrenginio pridėsite GPS jutiklį ir nuskaitysite jo reikšmes.

## Virtualioji aparatinė įranga

Virtualiajame IoT įrenginyje bus naudojamas imituojamas GPS jutiklis, pasiekiamas per UART nuoseklųjį prievadą.

Fizinis GPS jutiklis turės anteną, kuri priima GPS palydovų radijo bangas ir paverčia GPS signalus GPS duomenimis. Virtualioji versija tai imituoja leisdama nustatyti platumą ir ilgumą, siųsti neapdorotus NMEA sakinius arba įkelti GPX failą su keliomis vietomis, kurias galima pateikti paeiliui.

> 🎓 NMEA sakiniai bus aptarti vėliau šioje pamokoje

### Jutiklio pridėjimas prie CounterFit

Norėdami naudoti virtualųjį GPS jutiklį, turite jį pridėti prie CounterFit programos

#### Užduotis – pridėti jutiklį prie CounterFit

Pridėkite GPS jutiklį prie CounterFit programos.

1. Kompiuteryje sukurkite naują Python programą aplanke, pavadintame `gps-sensor` su vienu failu, pavadintu `app.py` ir Python virtualiąja aplinka, tada pridėkite CounterFit pip paketus.

    > ⚠️ Jei reikia, galite peržiūrėti [1 pamokos instrukcijas, kaip sukurti ir nustatyti CounterFit Python projektą](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Įdiekite papildomą Pip paketą, kuris įdiegs CounterFit tarpinį modulį, galintį palaikyti ryšį su UART jutikliais per nuoseklųjį ryšį. Įsitikinkite, kad jį diegiate terminale, kuriame aktyvuota virtualioji aplinka.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Įsitikinkite, kad CounterFit žiniatinklio programa veikia

1. Sukurkite GPS jutiklį:

    1. Laukelyje *Sukurti jutiklį* srityje *Jutikliai* išskleidžiamajame laukelyje *Jutiklio tipas* pasirinkite *UART GPS*.

    1. Palikite *Prievadas* nustatytą į */dev/ttyAMA0*

    1. Pasirinkite **Pridėti** mygtuką, kad sukurtumėte GPS jutiklį prievade `/dev/ttyAMA0`

    ![GPS jutiklio nustatymai](../../../../../translated_images/lt/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    GPS jutiklis bus sukurtas ir rodomas jutiklių sąraše.

    ![Sukurtas GPS jutiklis](../../../../../translated_images/lt/counterfit-gps-sensor.3fbb15af0a536756.webp)

## GPS jutiklio programavimas

Dabar virtualųjį IoT įrenginį galima užprogramuoti naudoti virtualųjį GPS jutiklį.

### Užduotis – užprogramuoti GPS jutiklį

Užprogramuokite GPS jutiklio programą.

1. Įsitikinkite, kad `gps-sensor` programa atidaryta VS Code

1. Atidarykite failą `app.py` failą

1. Failo viršuje pridėkite šį kodą `app.py` kad prijungtumėte programą prie CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Toliau pridėkite šį kodą, kad importuotumėte reikalingas bibliotekas, įskaitant CounterFit nuosekliojo prievado biblioteką:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Šis kodas importuoja `serial` modulį iš `counterfit_shims_serial` Pip paketo. Tada jis prisijungia prie `/dev/ttyAMA0` nuosekliojo prievado – tai nuosekliojo prievado adresas, kurį virtualusis GPS jutiklis naudoja savo UART prievadui.

1. Toliau pridėkite šį kodą, kad skaitytumėte duomenis iš nuosekliojo prievado ir išspausdintumėte reikšmes konsolėje:

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Apibrėžiama funkcija, pavadinta `print_gps_data` kuri konsolėje išspausdina jai perduotą eilutę.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Paleiskite šį kodą kitame terminale nei tas, kuriame veikia CounterFit programa, kad CounterFit programa liktų veikianti.

1. CounterFit programoje pakeiskite GPS jutiklio reikšmę. Tai galite padaryti vienu iš šių būdų:

    * Nustatykite **Šaltinį** į `Lat/Lon`, o platumą, ilgumą ir palydovų, naudotų GPS padėčiai nustatyti, skaičių įveskite tiesiogiai. Ši reikšmė bus siunčiama tik vieną kartą, todėl pažymėkite laukelį **Kartoti** , kad duomenys būtų kartojami kas sekundę.

      ![GPS jutiklis su pasirinkta platuma ir ilguma](../../../../../translated_images/lt/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Nustatykite **Šaltinį** į `NMEA` ir į teksto laukelį įtraukite NMEA sakinių. Visos šios reikšmės bus siunčiamos, prieš kiekvieną naują GGA padėties nustatymo (fiksavimo) sakinį palaukiant 1 sekundę.

      ![GPS jutiklis su nustatytais NMEA sakiniais](../../../../../translated_images/lt/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Šiems sakiniams sugeneruoti, pavyzdžiui, galite naudoti įrankį [nmeagen.org](https://www.nmeagen.org) ir nubraižyti maršrutą žemėlapyje. Šios reikšmės bus siunčiamos tik vieną kartą, todėl pažymėkite laukelį **Kartoti** , kad duomenys būtų pakartoti praėjus sekundei po to, kai visi jie bus išsiųsti.

    * Nustatykite **Šaltinį** į GPX failą ir įkelkite GPX failą su maršruto vietomis. GPX failus galite atsisiųsti iš daugelio populiarių žemėlapių ir žygių svetainių, pavyzdžiui, [AllTrails](https://www.alltrails.com/). Šiuose failuose yra kelios GPS vietos, sudarančios maršrutą, o GPS jutiklis kas 1 sekundę pateiks naują vietą.

      ![GPS jutiklis su nustatytu GPX failu](../../../../../translated_images/lt/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Šios reikšmės bus siunčiamos tik vieną kartą, todėl pažymėkite laukelį **Kartoti** , kad duomenys būtų pakartoti praėjus sekundei po to, kai visi jie bus išsiųsti.

    Sukonfigūravę GPS nustatymus, pasirinkite **Nustatyti** mygtuką, kad pritaikytumėte šias reikšmes jutikliui.

1. Matysite neapdorotą GPS jutiklio išvestį, panašią į šią:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Šį kodą rasite aplanke [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 GPS jutiklio programa veikia sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->