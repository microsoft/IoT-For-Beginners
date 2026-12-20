# Controlează un releu – hardware IoT virtual

În această parte a lecției, vei adăuga un releu la dispozitivul tău IoT virtual, pe lângă senzorul de umiditate a solului, și îl vei controla în funcție de nivelul de umiditate a solului.

## Hardware virtual

Dispozitivul IoT virtual va folosi un releu Grove simulat. Astfel, acest laborator este la fel ca atunci când se folosește un Raspberry Pi cu un releu Grove fizic.

Într-un dispozitiv IoT fizic, releul ar fi un releu normal deschis (ceea ce înseamnă că circuitul de ieșire este deschis sau deconectat atunci când releului nu îi este transmis niciun semnal). Un astfel de releu poate gestiona circuite de ieșire de până la 250 V și 10 A.

### Adaugă releul în CounterFit

Pentru a utiliza un releu virtual, trebuie să îl adaugi în aplicația CounterFit

#### Sarcină

Adaugă releul în aplicația CounterFit.

1. Deschide `soil-moisture-sensor` proiectul din lecția anterioară în VS Code, dacă nu este deja deschis. Vei adăuga cod la acest proiect.

1. Asigură-te că aplicația web CounterFit rulează

1. Creează un releu:

    1. În caseta *Creare actuator* din panoul *Actuatoare* , deschide lista derulantă a casetei *Tip actuator* și selectează *Releu*.

    1. Setează *Pinul* la *5*

    1. Selectează butonul **Adaugă** pentru a crea releul pe pinul 5

    ![Setările releului](../../../../../translated_images/ro/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Releul va fi creat și va apărea în lista de actuatoare.

    ![Releul creat](../../../../../translated_images/ro/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Programează releul

Aplicația pentru senzorul de umiditate a solului poate fi acum programată să utilizeze releul virtual.

### Sarcină

Programează dispozitivul virtual.

1. Deschide `soil-moisture-sensor` proiectul din lecția anterioară în VS Code, dacă nu este deja deschis. Vei adăuga cod la acest proiect.

1. Adaugă următorul cod în fișierul `app.py` de mai jos, după importurile existente:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Această instrucțiune importă `GroveRelay` din bibliotecile Grove Python shim pentru a interacționa cu releul Grove virtual.

1. Adaugă următorul cod după declarația clasei `ADC` pentru a crea o instanță de `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Aceasta creează un releu folosind pinul **5**, pinul la care ai conectat releul.

1. Pentru a testa dacă releul funcționează, adaugă următoarele în `while True:` :

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Codul pornește releul, așteaptă 0,5 secunde, apoi îl oprește.

1. Rulează aplicația Python. Releul va porni și se va opri la fiecare 10 secunde, cu o întârziere de jumătate de secundă între pornire și oprire. Vei vedea releul virtual din aplicația CounterFit închizându-se și deschizându-se pe măsură ce releul pornește și se oprește.

    ![Releul virtual pornind și oprindu-se](../../../../../images/virtual-relay-turn-on-off.gif)

## Controlează releul în funcție de umiditatea solului

Acum că releul funcționează, acesta poate fi controlat ca răspuns la citirile umidității solului.

### Sarcină

Controlează releul.

1. Șterge cele 3 linii de cod pe care le-ai adăugat pentru a testa releul. Înlocuiește-le cu următorul cod:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Acest cod verifică nivelul de umiditate a solului măsurat de senzor. Dacă nivelul este peste 450, pornește releul, iar dacă scade sub 450, îl oprește.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Rulează aplicația Python. Vei vedea releul pornind sau oprindu-se în funcție de nivelul de umiditate a solului. Modifică setările *Valoare* sau *Aleatoriu* ale senzorului de umiditate a solului pentru a vedea cum se schimbă valoarea.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Poți găsi acest cod în folderul [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) .

😀 Programul tău în care senzorul virtual de umiditate a solului controlează un releu a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->