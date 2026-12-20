# Soma data za GPS - Vifaa pepe vya IoT

Katika sehemu hii ya somo, utaongeza kihisi cha GPS kwenye kifaa chako pepe cha IoT, na kusoma thamani kutoka humo.

## Vifaa pepe

Kifaa pepe cha IoT kitatumia kihisi cha GPS kilichoigizwa ambacho kinaweza kufikiwa kupitia UART kwa kutumia mlango wa mfululizo.

Kihisi halisi cha GPS huwa na antena ya kupokea mawimbi ya redio kutoka kwa setilaiti za GPS, na kubadilisha mawimbi hayo kuwa data za GPS. Toleo pepe huiga hili kwa kukuruhusu kuweka latitudo na longitudo, kutuma sentensi ghafi za NMEA, au kupakia faili ya GPX yenye maeneo mengi yanayoweza kurejeshwa moja baada ya jingine.

> 🎓 Sentensi za NMEA zitajadiliwa baadaye katika somo hili

### Ongeza kihisi kwenye CounterFit

Ili kutumia kihisi pepe cha GPS, unahitaji kuongeza kimoja kwenye programu ya CounterFit

#### Kazi - ongeza kihisi kwenye CounterFit

Ongeza kihisi cha GPS kwenye programu ya CounterFit.

1. Unda programu mpya ya Python kwenye kompyuta yako katika folda inayoitwa `gps-sensor` yenye faili moja inayoitwa `app.py` na mazingira pepe ya Python, kisha ongeza vifurushi vya pip vya CounterFit.

    > ⚠️ Unaweza kurejelea [maagizo ya kuunda na kusanidi mradi wa Python wa CounterFit katika somo la 1 ikihitajika](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Sakinisha kifurushi kingine cha Pip ili kusakinisha shim ya CounterFit inayoweza kuwasiliana na vihisi vinavyotumia UART kupitia muunganisho wa mfululizo. Hakikisha unakisakinisha kupitia terminal ambayo mazingira pepe yamewashwa.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Hakikisha programu ya wavuti ya CounterFit inaendeshwa

1. Unda kihisi cha GPS:

    1. Katika *kisanduku cha Unda kihisi* kwenye kidirisha cha *Vihisi* kunjuzi ya kisanduku cha *Aina ya kihisi* na uchague *UART GPS*.

    1. Acha *Mlango* ukiwa umewekwa kuwa */dev/ttyAMA0*

    1. Chagua kitufe cha **Ongeza** ili kuunda kihisi cha GPS kwenye mlango `/dev/ttyAMA0`

    ![Mipangilio ya kihisi cha GPS](../../../../../translated_images/sw/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    Kihisi cha GPS kitaundwa na kuonekana kwenye orodha ya vihisi.

    ![Kihisi cha GPS kilichoundwa](../../../../../translated_images/sw/counterfit-gps-sensor.3fbb15af0a536756.webp)

## Panga kihisi cha GPS

Kifaa pepe cha IoT sasa kinaweza kupangwa ili kitumie kihisi pepe cha GPS.

### Kazi - panga kihisi cha GPS

Panga programu ya kihisi cha GPS.

1. Hakikisha kwamba `gps-sensor` programu imefunguliwa katika VS Code

1. Fungua `app.py` faili

1. Ongeza msimbo ufuatao mwanzoni mwa `app.py` ili kuunganisha programu na CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Ongeza msimbo ufuatao hapa chini ili kuleta baadhi ya maktaba zinazohitajika, ikiwemo maktaba ya mlango wa mfululizo wa CounterFit:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Msimbo huu huleta moduli ya `serial` kutoka kwenye kifurushi cha `counterfit_shims_serial` Pip. Kisha huunganisha kwenye `/dev/ttyAMA0` mlango wa mfululizo - hii ndiyo anwani ya mlango wa mfululizo ambao kihisi pepe cha GPS hutumia kwa mlango wake wa UART.

1. Ongeza msimbo ufuatao hapa chini ili kusoma kutoka kwenye mlango wa mfululizo na kuchapisha thamani kwenye dashibodi:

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

    Kazi inayoitwa `print_gps_data` imefafanuliwa; huchapisha kwenye dashibodi mstari unaopitishwa kwake.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Endesha msimbo huu, ukihakikisha unatumia terminal tofauti na ile inayoendesha programu ya CounterFit, ili programu ya CounterFit iendelee kufanya kazi.

1. Katika programu ya CounterFit, badilisha thamani ya kihisi cha GPS. Unaweza kufanya hivi kwa mojawapo ya njia zifuatazo:

    * Weka **Chanzo** kuwa `Lat/Lon`, kisha weka latitudo, longitudo na idadi ya setilaiti zinazotumika kupata kipimo sahihi cha GPS. Thamani hii itatumwa mara moja tu, kwa hivyo chagua kisanduku cha **Rudia** ili data ijirudie kila sekunde.

      ![Kihisi cha GPS kikiwa na latitudo na longitudo vilivyochaguliwa](../../../../../translated_images/sw/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Weka **Chanzo** kuwa `NMEA` na uongeze baadhi ya sentensi za NMEA kwenye kisanduku cha maandishi. Thamani hizi zote zitatumwa, kukiwa na ucheleweshaji wa sekunde 1 kabla ya kila sentensi mpya ya GGA (kipimo sahihi cha nafasi) kusomwa.

      ![Kihisi cha GPS kikiwa na sentensi za NMEA zilizowekwa](../../../../../translated_images/sw/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Unaweza kutumia zana kama vile [nmeagen.org](https://www.nmeagen.org) kutengeneza sentensi hizi kwa kuchora kwenye ramani. Thamani hizi zitatumwa mara moja tu, kwa hivyo chagua kisanduku cha **Rudia** ili data ijirudie sekunde moja baada ya yote kutumwa.

    * Weka **Chanzo** kuwa faili ya GPX, kisha upakie faili ya GPX yenye maeneo ya njia. Unaweza kupakua faili za GPX kutoka kwenye tovuti nyingi maarufu za ramani na matembezi, kama vile [AllTrails](https://www.alltrails.com/). Faili hizi huwa na maeneo mengi ya GPS yanayounda njia, na kihisi cha GPS kitarejesha kila eneo jipya kwa vipindi vya sekunde 1.

      ![Kihisi cha GPS kikiwa na faili ya GPX iliyowekwa](../../../../../translated_images/sw/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Thamani hizi zitatumwa mara moja tu, kwa hivyo chagua kisanduku cha **Rudia** ili data ijirudie sekunde moja baada ya yote kutumwa.

    Baada ya kusanidi mipangilio ya GPS, chagua kitufe cha **Weka** ili kuthibitisha thamani hizi kwenye kihisi.

1. Utaona matokeo ghafi kutoka kwa kihisi cha GPS, yanayofanana na yafuatayo:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 Programu yako ya kihisi cha GPS imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->