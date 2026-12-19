# Upravljanje relejem – Wio Terminal

U ovom ćete dijelu lekcije uz senzor vlage u tlu dodati relej na Wio Terminal i upravljati njime na temelju razine vlage u tlu.

## Hardver

Za Wio Terminal potreban je relej.

Relej koji ćete upotrebljavati jest [Grove relej](https://www.seeedstudio.com/Grove-Relay.html), normalno otvoreni relej (što znači da je izlazni krug otvoren ili odspojen kada se releju ne šalje signal) koji može podnijeti izlazne krugove do 250 V i 10 A.

To je digitalni aktuator pa se povezuje s digitalnim pinovima na Wio Terminalu. Kombinirani analogni/digitalni priključak već se upotrebljava za senzor vlage u tlu, pa se ovaj aktuator priključuje u drugi priključak, koji je kombinirani I<sub>2</sub>C i digitalni priključak.

### Povežite relej

Grove relej može se povezati s digitalnim priključkom Wio Terminala.

#### Zadatak

Povežite relej.

![Grove relej](../../../../../translated_images/hr/grove-relay.d426958ca210fbd0.webp)

1. Umetnite jedan kraj Grove kabela u priključnicu na releju. Može se umetnuti samo u jednom smjeru.

1. Dok Wio Terminal nije povezan s računalom ili drugim izvorom napajanja, spojite drugi kraj Grove kabela u lijevu Grove priključnicu na Wio Terminalu, gledajući u zaslon. Ostavite senzor vlage u tlu spojenim na desnu priključnicu.

![Grove relej spojen na lijevu priključnicu, a senzor vlage u tlu spojen na desnu priključnicu](../../../../../translated_images/hr/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Umetnite senzor vlage u tlu u zemlju ako to već niste učinili u prethodnoj lekciji.

## Programirajte relej

Sada možete programirati Wio Terminal za upotrebu priključenog releja.

### Zadatak

Programirajte uređaj.

1. Otvorite `soil-moisture-sensor` projekt iz prethodne lekcije u VS Codeu ako već nije otvoren. Nadogradit ćete taj projekt.

2. Za ovaj aktuator ne postoji biblioteka – riječ je o digitalnom aktuatoru kojim se upravlja signalom visoke ili niske razine. Da biste ga uključili, na pin šaljete signal visoke razine (3,3 V), a da biste ga isključili, šaljete signal niske razine (0 V). To možete učiniti pomoću ugrađene funkcije Arduino [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) . Najprije dodajte sljedeće na dno funkcije `setup` za postavljanje kombiniranog I<sub>2</sub>C/digitalnog priključka kao izlaznog pina za slanje napona releju:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` broj je priključka kombiniranog I<sub>2</sub>C/digitalnog priključka.

1. Da biste provjerili radi li relej, dodajte sljedeće u funkciju `loop` , ispod završnog `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Kod šalje signal visoke razine na pin na koji je priključen relej kako bi ga uključio, čeka 500 ms (pola sekunde), a zatim šalje signal niske razine kako bi isključio relej.

1. Izgradite i prenesite kod na Wio Terminal.

1. Nakon prijenosa relej će se uključivati i isključivati svakih 10 sekundi, s pola sekunde odgode između uključivanja i isključivanja. Čut ćete klik pri uključivanju i isključivanju releja. LED dioda na Grove pločici svijetlit će dok je relej uključen, a ugasit će se kada se relej isključi.

    ![Uključivanje i isključivanje releja](../../../../../images/relay-turn-on-off.gif)

## Upravljanje relejem pomoću vlage u tlu

Sada kada relej radi, njime se može upravljati kao odgovor na očitanja vlage u tlu.

### Zadatak

Upravljajte relejem.

1. Izbrišite 3 retka koda koja ste dodali za testiranje releja. Zamijenite ih sljedećim kodom:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Ovaj kod provjerava razinu vlage u tlu pomoću senzora vlage. Ako je veća od 450, uključuje relej, a isključuje ga kada padne ispod 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Izgradite i prenesite kod na Wio Terminal.

1. Nadzirite uređaj putem serijskog monitora. Vidjet ćete da se relej uključuje ili isključuje ovisno o razini vlage u tlu. Isprobajte ga u suhoj zemlji, a zatim dodajte vodu.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Ovaj kod možete pronaći u mapi [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Uspješno ste izradili program u kojem senzor vlage u tlu upravlja relejem.!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->