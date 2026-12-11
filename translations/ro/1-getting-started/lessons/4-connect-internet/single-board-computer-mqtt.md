# Controlează-ți lampa de noapte prin Internet - Hardware IoT virtual și Raspberry Pi

Dispozitivul IoT trebuie programat pentru a comunica cu *test.mosquitto.org* folosind MQTT pentru a trimite valori de telemetrie cu citirea senzorului de lumină și a primi comenzi pentru a controla LED-ul.

În această parte a lecției, vei conecta Raspberry Pi-ul sau dispozitivul IoT virtual la un broker MQTT.

## Instalează pachetul client MQTT

Pentru a comunica cu brokerul MQTT, trebuie să instalezi un pachet de bibliotecă MQTT pentru pip fie pe Pi, fie în mediul virtual, dacă folosești un dispozitiv virtual.

### Sarcină

Instalează pachetul pip

1. Deschide proiectul lămpii de noapte în VS Code.

1. Dacă folosești un dispozitiv IoT virtual, asigură-te că terminalul rulează în mediul virtual. Dacă folosești un Raspberry Pi, nu vei utiliza un mediu virtual.

1. Rulează următoarea comandă pentru a instala pachetul MQTT pentru pip:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Programează dispozitivul

Dispozitivul este pregătit pentru programare.

### Sarcină

Scrie codul dispozitivului.

1. Adaugă următorul import la începutul `app.py` fișierului:

    ```python
    import paho.mqtt.client as mqtt
    ```

    Biblioteca `paho.mqtt.client` permite aplicației tale să comunice prin MQTT.

1. Adaugă următorul cod după definițiile senzorului de lumină și ale LED-ului:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Înlocuiește `<ID>` cu un ID unic, care va fi folosit ca nume pentru clientul acestui dispozitiv și, ulterior, pentru subiectele pe care dispozitivul le publică și la care se abonează. Brokerul *test.mosquitto.org* este public și este folosit de multe persoane, inclusiv de alți cursanți care parcurg această temă. Folosirea unui nume unic pentru clientul MQTT și a unor nume unice pentru subiecte asigură că nu vei intra în conflict cu codul altcuiva. Vei avea nevoie de acest ID și când vei crea codul serverului, mai târziu în această temă.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Adaugă următorul cod sub acest cod nou pentru a crea un obiect client MQTT și a te conecta la brokerul MQTT:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Acest cod creează obiectul client folosind API-ul pentru callback-uri din versiunea 2 a Paho, cu `client_id` setat la numele unic al clientului. Se conectează la brokerul MQTT public și pornește o buclă de procesare care rulează într-un fir de execuție în fundal și ascultă mesajele de pe toate subiectele la care clientul este abonat. Paho 2 necesită Python 3.7 sau o versiune mai nouă; folosește o versiune de Python care este încă acceptată.

1. Rulează codul în același mod în care ai rulat codul din partea anterioară a temei. Dacă folosești un dispozitiv IoT virtual, asigură-te că aplicația CounterFit rulează și că senzorul de lumină și LED-ul au fost create pe pinii corecți.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Poți găsi acest cod în folderul [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) sau în folderul [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Ai conectat cu succes dispozitivul la un broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->