# Mjerenje temperature – Raspberry Pi

U ovom dijelu lekcije dodat ćete temperaturni senzor svojem Raspberry Pi računalu.

## Hardver

Senzor koji ćete upotrijebiti je [senzor vlage i temperature DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), koji objedinjuje 2 senzora u jednom kućištu. Prilično je popularan, a dostupan je niz komercijalnih senzora koji kombiniraju temperaturu, vlagu, a ponekad i atmosferski tlak. Komponenta temperaturnog senzora je termistor s negativnim temperaturnim koeficijentom (NTC) , termistor čiji se otpor smanjuje s porastom temperature.

Ovo je digitalni senzor pa ima ugrađeni ADC koji stvara digitalni signal s podacima o temperaturi i vlazi koje mikrokontroler može očitati.

### Povežite temperaturni senzor

Temperaturni senzor Grove može se povezati s Raspberry Pi računalom.

#### Zadatak

Povežite temperaturni senzor

![Temperaturni senzor Grove](../../../../../translated_images/hr/grove-dht11.07f8eafceee17004.webp)

1. Umetnite jedan kraj kabela Grove u utičnicu senzora vlage i temperature. Može se umetnuti samo na jedan način.

1. Dok je Raspberry Pi isključen, povežite drugi kraj kabela Grove s digitalnom utičnicom označenom **D5** na Grove Base hatu priključenom na Pi. Ta je utičnica druga slijeva, u nizu utičnica pokraj GPIO pinova.

![Temperaturni senzor Grove povezan s utičnicom A0](../../../../../translated_images/hr/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Programirajte temperaturni senzor

Sada možete programirati uređaj za upotrebu priključenog temperaturnog senzora.

### Zadatak

Programirajte uređaj.

1. Uključite Pi i pričekajte da se pokrene

1. Pokrenite VS Code izravno na Pi računalu ili se povežite putem proširenja Remote SSH.

    > ⚠️ Ako je potrebno, pogledajte [upute za postavljanje i pokretanje VS Codea u 1. lekciji](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. U terminalu izradite novu mapu u `pi` početnoj mapi korisnika pod nazivom `temperature-sensor`. U toj mapi izradite datoteku pod nazivom `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Otvorite ovu mapu u VS Codeu

1. Da biste upotrebljavali senzor temperature i vlage, potrebno je instalirati dodatni Pip paket. U terminalu u VS Codeu pokrenite sljedeću naredbu da biste instalirali ovaj Pip paket na Pi:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Dodajte sljedeći kod u `app.py` datoteku da biste uvezli potrebne biblioteke:

    ```python
    import time
    from seeed_dht import DHT
    ```

    Naredba `from seeed_dht import DHT` uvozi `DHT` klasu senzora za rad s temperaturnim senzorom Grove iz `seeed_dht` modula.

1. Dodajte sljedeći kod nakon prethodnog da biste stvorili instancu klase koja upravlja temperaturnim senzorom:

    ```python
    sensor = DHT("11", 5)
    ```

    Time se deklarira instanca klase `DHT` koja upravlja senzorom **D**igitalnim **H**lažnosti i **T**emperature. Prvi parametar govori kodu da se upotrebljava senzor *DHT11* — biblioteka koju upotrebljavate podržava i druge varijante ovog senzora. Drugi parametar govori kodu da je senzor povezan s digitalnim priključkom `D5` na Grove Base hatu.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Nakon prethodnog koda dodajte beskonačnu petlju koja očitava vrijednost temperaturnog senzora i ispisuje je u konzolu:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Poziv `sensor.read()` vraća tuple s vrijednostima vlage i temperature. Potrebna vam je samo vrijednost temperature pa se vlaga zanemaruje. Zatim se vrijednost temperature ispisuje u konzolu.

1. Na kraju dodajte kratko mirovanje od deset sekundi u `loop` jer nije potrebno neprekidno provjeravati temperaturu. Mirovanje smanjuje potrošnju energije uređaja.

    ```python
    time.sleep(10)
    ```

1. U terminalu VS Codea pokrenite sljedeće da biste pokrenuli aplikaciju Python:

    ```sh
    python3 app.py
    ```

    U konzoli bi se trebale prikazivati vrijednosti temperature. Zagrijte senzor, primjerice pritisnite palac na njega ili upotrijebite ventilator, kako biste vidjeli promjenu vrijednosti:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Ovaj kod možete pronaći u mapi [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) .

😀 Uspješno ste izradili program za temperaturni senzor!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->