# Upravljanje relejem – Raspberry Pi

U ovom ćete dijelu lekcije uz senzor vlažnosti tla dodati rele na Raspberry Pi i upravljati njime na temelju razine vlage u tlu.

## Hardver

Za Raspberry Pi potreban je rele.

Rele koji ćete upotrijebiti je [Grove rele](https://www.seeedstudio.com/Grove-Relay.html), normalno otvoreni rele (što znači da je izlazni krug otvoren, odnosno odspojen kada rele ne prima signal) koji može upravljati izlaznim krugovima do 250 V i 10 A.

To je digitalni aktuator pa se povezuje s digitalnim priključkom na Grove Base Hatu.

### Povežite rele

Grove rele može se povezati s Raspberry Pi uređajem.

#### Zadatak

Povežite rele.

![Grove rele](../../../../../translated_images/hr/grove-relay.d426958ca210fbd0.webp)

1. Umetnite jedan kraj Grove kabela u utičnicu na releju. Može se umetnuti samo u jednom smjeru.

1. Dok je Raspberry Pi isključen, povežite drugi kraj Grove kabela s digitalnom utičnicom označenom **D5** na Grove Base Hatu priključenom na Pi. Ta je utičnica druga slijeva, u redu utičnica pokraj GPIO priključaka. Ostavite senzor vlažnosti tla povezan s utičnicom **A0** .

![Grove rele povezan s utičnicom D5, a senzor vlažnosti tla povezan s utičnicom A0](../../../../../translated_images/hr/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Umetnite senzor vlažnosti tla u tlo ako to već niste učinili u prethodnoj lekciji.

## Programirajte rele

Sada možete programirati Raspberry Pi da upotrebljava priključeni rele.

### Zadatak

Programirajte uređaj.

1. Uključite Pi i pričekajte da se pokrene

1. Otvorite `soil-moisture-sensor` projekt iz prethodne lekcije u VS Codeu ako već nije otvoren. Nadogradit ćete taj projekt.

1. Dodajte sljedeći kod u `app.py` datoteku, ispod postojećih naredbi za uvoz:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Ova naredba uvozi `GroveRelay` iz biblioteka Grove Python za upravljanje Grove relejem.

1. Dodajte sljedeći kod ispod deklaracije `ADC` klase da biste stvorili instancu `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Time se stvara rele pomoću priključka **D5**, , digitalnog priključka na koji ste povezali rele.

1. Da biste provjerili radi li rele, dodajte sljedeće u `while True:` petlju:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Kod uključuje rele, čeka 0,5 sekundi, a zatim ga isključuje.

1. Pokrenite aplikaciju Python. Rele će se uključivati i isključivati svakih 10 sekundi, uz pola sekunde između uključivanja i isključivanja. Čut ćete kako rele klikne pri uključivanju, a zatim pri isključivanju. LED lampica na Grove pločici svijetlit će dok je rele uključen, a ugasit će se kada se rele isključi.

    ![Rele se uključuje i isključuje](../../../../../images/relay-turn-on-off.gif)

## Upravljanje relejem na temelju vlažnosti tla

Sada kada rele radi, njime se može upravljati ovisno o očitanjima vlažnosti tla.

### Zadatak

Upravljajte relejem.

1. Izbrišite tri retka koda koja ste dodali za testiranje releja. Zamijenite ih sljedećim kodom:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Ovaj kod očitava razinu vlage u tlu pomoću senzora vlažnosti tla. Ako je vrijednost veća od 450, uključuje rele, a isključuje ga kada vrijednost padne ispod 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Pokrenite aplikaciju Python. Vidjet ćete kako se rele uključuje ili isključuje ovisno o razini vlage u tlu. Isprobajte u suhom tlu, a zatim dodajte vodu.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Ovaj kod možete pronaći u mapi [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 Uspješno ste izradili program u kojem senzor vlažnosti tla upravlja relejem!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->