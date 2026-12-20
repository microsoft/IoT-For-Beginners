# Automaattinen kasvien kastelu

![Tämän oppitunnin yleiskuva sketchnote-muodossa](../../../../../translated_images/fi/lesson-7.30b5f577d3cb8e03.webp)

> Sketchnote-kuvitus: [Nitya Narasimhan](https://github.com/nitya). Klikkaa kuvaa nähdäksesi sen suurempana.

Tämä oppitunti opetettiin osana [IoT for Beginners -projektin 2. osaa – digitaalista maataloutta](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) Microsoft Reactorin [järjestämää sarjaa](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![IoT-pohjainen automaattinen kasvien kastelu](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Ennakkotietovisa

[Ennakkotietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Johdanto

Edellisellä oppitunnilla opit seuraamaan maaperän kosteutta. Tällä oppitunnilla opit rakentamaan automaattisen kastelujärjestelmän keskeiset osat niin, että järjestelmä reagoi maaperän kosteuteen. Opit myös ajoituksesta: siitä, kuinka antureiden reagointi muutoksiin voi kestää ja kuinka toimilaitteiden toiminta voi muuttaa antureiden mittaamia ominaisuuksia viiveellä.

Tällä oppitunnilla käsittelemme seuraavia aiheita:

* [Suuritehoisten laitteiden ohjaaminen pienitehoisella IoT-laitteella](#control-high-power-devices-from-a-low-power-iot-device)
* [Releen ohjaaminen](#control-a-relay)
* [Kasvin ohjaaminen MQTT:n kautta](#control-a-relay)
* [Anturien ja toimilaitteiden ajoitus](#sensor-and-actuator-timing)
* [Ajoituksen lisääminen kasvin ohjauspalvelimeen](#add-timing-to-your-plant-control-server)

## Suuritehoisten laitteiden ohjaaminen pienitehoisella IoT-laitteella

IoT-laitteet käyttävät matalaa jännitettä. Se riittää antureille ja pienitehoisille toimilaitteille, kuten LED-valoille, mutta ei suurempien laitteiden, kuten kastelussa käytettävän vesipumpun, ohjaamiseen. Jopa pienet huonekasveille sopivat pumput kuluttavat liikaa virtaa IoT-kehityssarjalle ja polttaisivat sen piirilevyn.

> 🎓 Ampeereina mitattu sähkövirta (A)on piirissä kulkevan sähkön määrä. Jännite saa sähkön liikkeelle, ja sähkövirta kertoo, kuinka paljon sitä kulkee. Voit lukea lisää sähkövirrasta Wikipedian [sähkövirtaa käsittelevältä sivulta](https://wikipedia.org/wiki/Electric_current).

Ratkaisuna on kytkeä pumppu ulkoiseen virtalähteeseen ja käyttää toimilaitetta pumpun käynnistämiseen samalla tavalla kuin sytyttäisit valon. Siihen tarvitaan vain pieni määrä energiaa (kehosi tuottamana) sormen kääntäessä kytkintä, joka yhdistää valon 110 voltin verkkojännitteeseen/240 volttiin.

![Valokatkaisin sytyttää valon](../../../../../translated_images/fi/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Verkkosähkö](https://wikipedia.org/wiki/Mains_electricity) tarkoittaa monissa osissa maailmaa kansallisen infrastruktuurin kautta koteihin ja yrityksiin toimitettavaa sähköä.

✅ IoT-laitteet voivat yleensä tuottaa 3,3 V:n tai 5 V:n jännitteen ja alle 1 ampeerin (1 A:n) sähkövirran. Vertaa tätä verkkosähköön, jonka jännite on useimmiten 230 V (Pohjois-Amerikassa 120 V ja Japanissa 100 V)ja jolla voidaan syöttää virtaa laitteille, joiden kulutus on 30 A.

Tähän voidaan käyttää useita toimilaitteita, kuten olemassa oleviin kytkimiin kiinnitettäviä mekaanisia laitteita, jotka jäljittelevät kytkimen kääntämistä sormella. Yleisin niistä on rele.

### Releet

Rele on sähkömekaaninen kytkin, joka muuntaa sähköisen signaalin mekaaniseksi liikkeeksi ja kytkee siten kytkimen päälle. Releen keskeinen osa on sähkömagneetti.

> 🎓 [Sähkömagneetit](https://wikipedia.org/wiki/Electromagnet) ovat magneetteja, jotka syntyvät, kun sähkö kulkee lankakelan läpi. Kun sähkö kytketään päälle, kela magnetisoituu. Kun sähkö katkaistaan, kela menettää magneettisuutensa.

![Päällä ollessaan sähkömagneetti luo magneettikentän, joka kytkee lähtöpiirin päälle](../../../../../translated_images/fi/relay-on.4db16a0fd6b66926.webp)

Releessä ohjauspiiri syöttää virtaa sähkömagneetille. Kun sähkömagneetti on päällä, se vetää vipua, joka liikuttaa kytkintä. Tällöin kosketinpari sulkeutuu ja lähtöpiiri täydentyy.

![Pois päältä ollessaan sähkömagneetti ei luo magneettikenttää, joten lähtöpiirin kytkin on pois päältä](../../../../../translated_images/fi/relay-off.c34a178a2960fecd.webp)

Kun ohjauspiiri on pois päältä, sähkömagneetti sammuu, vipu vapautuu ja koskettimet avautuvat, jolloin lähtöpiiri katkeaa. Releet ovat digitaalisia toimilaitteita: suuri signaali kytkee releen päälle ja pieni signaali sammuttaa sen.

Lähtöpiirillä voidaan syöttää virtaa muille laitteille, kuten kastelujärjestelmälle. IoT-laite voi kytkeä releen päälle, jolloin kastelujärjestelmään virtaa sähköä ja kasvit saavat vettä. Sen jälkeen IoT-laite voi sammuttaa releen, katkaista kastelujärjestelmän virransyötön ja sulkea veden.

![Rele käynnistää pumpun, joka pumppaa vettä kasville](../../../../../images/strawberry-pump.gif)

Yllä olevassa videossa rele kytketään päälle. Releessä oleva LED-valo syttyy osoittamaan, että rele on päällä (joissakin relekorteissa on LED-valot, jotka osoittavat, onko rele päällä vai pois päältä)ja pumppuun syötetään virtaa, jolloin se käynnistyy ja pumppaa vettä kasville.

> 💁 Releillä voidaan myös vaihtaa kahden lähtöpiirin välillä sen sijaan, että yksi piiri vain kytkettäisiin päälle ja pois. Vivun liikkuessa kytkin siirtyy täydentämään yhtä lähtöpiiriä ja sitten toista. Piireillä on yleensä yhteinen virtaliitäntä tai maadoitusliitäntä.

✅ Ota selvää: Releitä on useita tyyppejä, jotka eroavat toisistaan esimerkiksi sen suhteen, kytkeekö ohjauspiiri releen päälle vai pois päältä, kun siihen syötetään virtaa, tai onko releessä useita lähtöpiirejä. Tutustu näihin eri tyyppeihin.

Kun vipu liikkuu, sen osumisesta sähkömagneettiin kuuluu yleensä selkeä napsahdus.

> 💁 Rele voidaan kytkeä niin, että liitännän muodostuminen katkaisee releen virransyötön ja sammuttaa sen. Tällöin releen virransyöttö palautuu ja se käynnistyy uudelleen, ja niin edelleen. Rele napsuu tällöin erittäin nopeasti ja surisee. Näin toimivat eräät ensimmäisistä sähköovikellojen summerimalleista.

### Releen tehonsyöttö

Sähkömagneetti ei tarvitse paljon virtaa vivun vetämiseen, joten sitä voidaan ohjata IoT-kehityssarjan 3,3 V:n tai 5 V:n lähdöllä. Lähtöpiiristä voidaan releen mukaan syöttää paljon enemmän tehoa, jopa verkkosähköä tai teollisuuskäyttöön tarkoitettuja erittäin suuria tehoja. Näin IoT-kehityssarjalla voidaan ohjata kastelujärjestelmää: yhden kasvin pienestä pumpusta aina valtavan kaupallisen maatilan teollisuusjärjestelmään.

![Grove-rele, jossa ohjauspiiri, lähtöpiiri ja rele on merkitty](../../../../../translated_images/fi/grove-relay-labelled.293e068f5c3c2a19.webp)

Yllä olevassa kuvassa on Grove-rele. Ohjauspiiri yhdistetään IoT-laitteeseen, joka kytkee releen päälle tai pois päältä 3,3 V:n tai 5 V:n jännitteellä. Lähtöpiirissä on kaksi liitintä, joista kumpi tahansa voi olla virtaliitäntä tai maadoitus. Lähtöpiiri kestää enintään 250 V:n jännitteen ja 10 A:n virran, mikä riittää monenlaisille verkkovirralla toimiville laitteille. Saatavilla on myös releitä, jotka kestävät vielä suurempia tehoja.

![Releellä kytketty pumppu](../../../../../translated_images/fi/pump-wired-to-relay.66c5cfc0d8918990.webp)

Yllä olevassa kuvassa pumppuun syötetään virtaa releen kautta. Punainen johto yhdistää USB-virtalähteen +5 V:n liittimen releen lähtöpiirin toiseen liittimeen, ja toinen punainen johto yhdistää lähtöpiirin toisen liittimen pumppuun. Musta johto yhdistää pumpun USB-virtalähteen maadoitukseen. Kun rele kytkeytyy päälle, piiri täydentyy ja pumppuun syötetään 5 V:n jännite, jolloin se käynnistyy.

## Releen ohjaaminen

Voit ohjata relettä IoT-kehityssarjallasi.

### Tehtävä – releen ohjaaminen

Ohjaa relettä IoT-laitteellasi tekemällä aiheeseen liittyvä opas:

* [Arduino – Wio Terminal](wio-terminal-relay.md)
* [Yksilevytietokone – Raspberry Pi](pi-relay.md)
* [Yksilevytietokone – virtuaalilaite](virtual-device-relay.md)

## Kasvin ohjaaminen MQTT:n kautta

Tähän asti relettä on ohjannut suoraan IoT-laite yhden maaperän kosteuslukeman perusteella. Kaupallisessa kastelujärjestelmässä ohjauslogiikka keskitetään, jolloin kastelupäätökset voidaan tehdä useiden anturien tietojen perusteella ja kaikkia asetuksia voidaan muuttaa yhdessä paikassa. Voit simuloida tätä ohjaamalla relettä MQTT:n kautta.

### Tehtävä – releen ohjaaminen MQTT:n kautta

1. Lisää tarvittavat MQTT-kirjastot,/pip-paketit ja koodi `soil-moisture-sensor` projektiisi, jotta se voi muodostaa yhteyden MQTT:hen. Anna asiakastunnukseksi `soilmoisturesensor_client` ID:lläsi etuliitetty nimi.

    > ⚠️ Tarvittaessa voit katsoa [projektin 1 oppitunnin 4 ohjeita MQTT-yhteyden muodostamiseen](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Lisää tarvittava laitekoodi, jolla lähetetään telemetriatietoja maaperän kosteusasetuksista. Anna telemetriaviestin ominaisuudelle nimeksi `soil_moisture`.

    > ⚠️ Tarvittaessa voit katsoa [projektin 1 oppitunnin 4 ohjeita telemetriatietojen lähettämiseen MQTT:hen](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Luo paikallisen palvelimen koodi, joka tilaa telemetriatietoja ja lähettää komennon releen ohjaamiseen kansioon `soil-moisture-sensor-server`. Anna komennon viestin ominaisuudelle nimeksi `relay_on`ja asiakastunnukseksi `soilmoisturesensor_server` ID:lläsi etuliitetty nimi. Käytä samaa rakennetta kuin projektin 1 oppitunnin 4 palvelinkoodissa, sillä lisäät siihen koodia myöhemmin tällä oppitunnilla.

    > ⚠️ Tarvittaessa voit katsoa [ohjeita telemetriatietojen lähettämiseen MQTT:hen](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) ja [komentojen lähettämiseen MQTT:n kautta](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) projektin 1 oppitunnilla 4.

1. Lisää tarvittavaan laitekoodiin releen ohjaus vastaanotettujen komentojen perusteella käyttämällä viestin `relay_on` ominaisuutta. Lähetä arvo true, jos `relay_on` on `soil_moisture` suurempi kuin 450, muussa tapauksessa lähetä arvo false. Käytä samaa logiikkaa, jonka lisäsit aiemmin IoT-laitteeseen.

    > ⚠️ Tarvittaessa voit katsoa [projektin 1 oppitunnin 4 ohjeita MQTT:stä vastaanotettuihin komentoihin vastaamiseen](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Löydät tämän koodin [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) kansiosta.

Varmista, että koodi on käynnissä laitteessasi ja paikallisessa palvelimessasi, ja testaa sitä muuttamalla maaperän kosteustasoa. Voit muuttaa virtuaalianturin lähettämiä arvoja tai lisätä vettä maahan tai poistaa anturin siitä.

## Anturien ja toimilaitteiden ajoitus

Oppitunnilla 3 rakensit yövalon eli LED-valon, joka syttyy heti, kun valoanturi havaitsee heikon valaistuksen. Valoanturi havaitsi valaistustason muutoksen välittömästi, joten laite pystyi reagoimaan nopeasti. Ainoana rajoituksena oli `loop` funktion tai `while True:` silmukan viive. IoT-kehittäjänä et kuitenkaan voi aina luottaa näin nopeaan takaisinkytkentään.

### Maaperän kosteuden ajoitus

Jos teit edellisen oppitunnin maaperän kosteusosuuden fyysisellä anturilla, huomasit ehkä, että maaperän kosteuslukeman laskeminen kastelun jälkeen kesti muutaman sekunnin. Tämä ei johdu anturin hitaudesta, vaan siitä, että veden imeytyminen maaperään vie aikaa.

> 💁 Jos kastelit aivan anturin lähellä, lukema saattoi laskea nopeasti ja sitten nousta taas. Tämä johtuu siitä, että anturin lähellä oleva vesi leviää muualle maaperään ja vähentää anturin kohdalla mitattua kosteutta.

![Maaperän kosteuslukema 658 ei muutu kastelun aikana, vaan laskee arvoon 320 vasta, kun vesi on imeytynyt maaperään](../../../../../translated_images/fi/soil-moisture-travel.a0e31af222cf1438.webp)

Yllä olevassa kaaviossa maaperän kosteuslukema on 658. Kasvia kastellaan, mutta lukema ei muutu heti, koska vesi ei ole vielä ehtinyt anturille. Kastelu voi jopa päättyä ennen kuin vesi saavuttaa anturin ja lukema laskee vastaamaan uutta kosteustasoa.

Jos kirjoittaisit koodia kastelujärjestelmän ohjaamiseen releellä maaperän kosteustasojen perusteella, sinun pitäisi ottaa tämä viive huomioon ja rakentaa IoT-laitteeseen älykkäämpi ajoitus.

✅ Pohdi hetki, miten voisit toteuttaa tämän.

### Anturien ja toimilaitteiden ajoituksen ohjaaminen

Kuvittele, että sinut on pyydetty rakentamaan maatilalle kastelujärjestelmä. Maaperän tyypin perusteella kasvien ihanteelliseksi kosteustasoksi on todettu analoginen jännitelukema 400–450.

Voisit ohjelmoida laitteen samalla tavalla kuin yövalon: aina kun anturin lukema on yli 450, käynnistetään rele, joka puolestaan käynnistää pumpun. Ongelmana on, että veden siirtyminen pumpusta maaperän läpi anturille kestää aikansa. Anturi pysäyttää kastelun havaitessaan lukeman 450, mutta kosteustaso jatkaa laskuaan, kun pumpattu vesi imeytyy maaperään. Lopputuloksena vettä menee hukkaan ja juuret voivat vahingoittua.

✅ Muista: liika vesi voi olla kasveille yhtä haitallista kuin liian vähäinen vesi, ja samalla tuhlaat arvokasta luonnonvaraa.

Parempi ratkaisu on ymmärtää, että toimilaitteen käynnistymisen ja anturin mittaaman ominaisuuden muuttumisen välillä on viive. Tämä tarkoittaa, että anturin pitäisi odottaa hetki ennen arvon seuraavaa mittausta, mutta toimilaite pitäisi myös sammuttaa hetkeksi ennen seuraavaa anturimittausta.

Kuinka kauan releen pitäisi olla kerrallaan päällä? Kannattaa olla varovainen ja pitää rele päällä vain lyhyen aikaa, odottaa sitten veden imeytymistä ja tarkistaa sen jälkeen kosteustasot uudelleen. Voit aina käynnistää releen uudelleen lisätäksesi vettä, mutta et voi poistaa vettä mullasta.

> 💁 Tällainen ajoituksen hallinta riippuu hyvin paljon rakennettavasta IoT-laitteesta, mitattavasta ominaisuudesta sekä käytetyistä antureista ja toimilaitteista.

![Mansikkakasvi, joka on yhdistetty veteen pumpun avulla. Pumppu on yhdistetty releeseen. Sekä rele että kasvin mullan kosteusanturi on yhdistetty Raspberry Pi -laitteeseen](../../../../../translated_images/fi/strawberry-with-pump.b410fc72ac6aabad.webp)

Minulla on esimerkiksi mansikkakasvi, jossa on mullan kosteusanturi ja releellä ohjattava pumppu. Olen havainnut, että veden lisäämisen jälkeen mullan kosteusarvon vakiintumiseen kuluu noin 20 sekuntia. Siksi minun täytyy sammuttaa rele ja odottaa 20 sekuntia ennen kosteustasojen tarkistamista. Vettä on mieluummin liian vähän kuin liikaa – voin aina käynnistää pumpun uudelleen, mutta en voi ottaa vettä pois kasvista.

![Vaihe 1: mittaa arvo. Vaihe 2: lisää vettä. Vaihe 3: odota veden imeytymistä multaan. Vaihe 4: mittaa arvo uudelleen](../../../../../translated_images/fi/soil-moisture-delay.865f3fae206db01d.webp)

Tämän perusteella paras toimintatapa olisi suunnilleen tällainen kastelujakso:

* Käynnistä pumppu 5 sekunniksi
* Odota 20 sekuntia
* Tarkista mullan kosteus
* Jos kosteustaso on edelleen tarvitsemaani korkeampi, toista yllä olevat vaiheet

Viisi sekuntia voi olla pumpulle liian pitkä aika, varsinkin jos kosteustaso ylittää tarvittavan tason vain hieman. Sopivan ajoituksen voi selvittää kokeilemalla ja säätämällä sitä anturidatan perusteella jatkuvan palautesilmukan avulla. Näin voidaan käyttää myös tarkempaa ajoitusta: pumppu voidaan esimerkiksi käynnistää sekunniksi jokaista vaaditun mullan kosteustason ylittävää 100 yksikköä kohden sen sijaan, että käytettäisiin aina kiinteää viiden sekunnin aikaa.

✅ Ota selvää: Onko ajoituksessa muita huomioon otettavia asioita? Voiko kasvia kastella aina, kun mullan kosteus on liian alhainen, vai onko kasvien kasteluun tiettyjä hyviä ja huonoja vuorokaudenaikoja?

> 💁 Sääennusteet voidaan ottaa huomioon myös ulkokasvatuksen automaattisia kastelujärjestelmiä ohjattaessa. Jos sadetta on odotettavissa, kastelun voi keskeyttää sateen loppumiseen asti. Siihen mennessä multa saattaa olla riittävän kosteaa, eikä sitä tarvitse kastella. Näin veden tuhlaaminen juuri ennen sadetta vältetään tehokkaammin.

## Lisää ajoitus kasvin ohjauspalvelimeen

Palvelimen koodia voidaan muokata niin, että kastelujakson ajoitusta hallitaan ja mullan kosteustasojen muuttumista odotetaan. Releen ajoitusta ohjaavan palvelinlogiikan vaiheet ovat seuraavat:

1. Telemetriaviesti vastaanotetaan
1. Tarkista mullan kosteustaso
1. Jos taso on sopiva, älä tee mitään. Jos lukema on liian korkea (eli mullan kosteus on liian alhainen) toimi näin:
    1. Lähetä komento, joka käynnistää releen
    1. Odota 5 sekuntia
    1. Lähetä komento, joka sammuttaa releen
    1. Odota 20 sekuntia, jotta mullan kosteustasot ehtivät vakiintua

Kastelujakso eli aika telemetriaviestin vastaanottamisesta siihen, että mullan kosteustasojen käsittelyä voidaan jatkaa, kestää noin 25 sekuntia. Lähetämme mullan kosteustasoja 10 sekunnin välein, joten viestit menevät päällekkäin: palvelimen odottaessa kosteustasojen vakiintumista vastaanotetaan uusi viesti, joka voi käynnistää toisen kastelujakson.

Tämän voi kiertää kahdella tavalla:

* Muuta IoT-laitteen koodia niin, että telemetriaa lähetetään vain minuutin välein. Näin kastelujakso ehtii päättyä ennen seuraavan viestin lähettämistä.
* Lopeta telemetrian tilaus kastelujakson ajaksi

Ensimmäinen vaihtoehto ei ole aina hyvä ratkaisu suurilla maatiloilla. Viljelijä saattaa haluta tallentaa mullan kosteustasot kastelun aikana myöhempää analysointia varten, esimerkiksi voidakseen tarkastella veden virtausta maatilan eri alueilla ja kohdentaa kastelua paremmin. Toinen vaihtoehto on parempi: koodi jättää telemetrian huomiotta silloin, kun se ei voi hyödyntää sitä, mutta telemetria on silti muiden siihen tilaavien palvelujen käytettävissä.

> 💁 IoT-dataa ei lähetetä vain yhdestä laitteesta yhdelle palvelulle. Sen sijaan monet laitteet voivat lähettää dataa välittäjälle, ja monet palvelut voivat kuunnella välittäjän kautta saatavaa dataa. Yksi palvelu voi esimerkiksi kuunnella mullan kosteustietoja ja tallentaa ne tietokantaan myöhempää analysointia varten. Toinen palvelu voi kuunnella samaa telemetriaa kastelujärjestelmän ohjaamiseksi.

### Tehtävä – lisää ajoitus kasvin ohjauspalvelimeen

Päivitä palvelimesi koodi niin, että se pitää releen päällä 5 sekuntia ja odottaa sen jälkeen 20 sekuntia.

1. Avaa `soil-moisture-sensor-server` kansio VS Codessa, jos se ei ole jo avoinna. Varmista, että virtuaaliympäristö on aktivoitu.

1. Avaa `app.py` tiedosto

1. Lisää seuraava koodi `app.py` tiedostoon olemassa olevien tuontilauseiden alapuolelle:

    ```python
    import threading
    ```

    Tämä lause tuo `threading` Python-kirjastoista. threading sallii Pythonin suorittaa muuta koodia odottamisen aikana.

1. Lisää seuraava koodi ennen palvelimen vastaanottamien telemetriaviestien käsittelystä vastaavaa `handle_telemetry` funktiota:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Tämä määrittää, kuinka kauan relettä käytetään (`water_time`)ja kuinka kauan sen jälkeen odotetaan ennen mullan kosteuden tarkistamista (`wait_time`).

1. Lisää tämän koodin alapuolelle seuraava:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Tässä koodissa määritetään funktio nimeltä `send_relay_command` joka lähettää MQTT:n kautta komennon releen ohjaamiseksi. Telemetria luodaan sanakirjana ja muunnetaan sitten JSON-merkkijonoksi. Kohteelle `state` välitetty arvo määrittää, pitääkö releen olla päällä vai pois päältä.

1. Lisää seuraava koodi `send_relay_code` funktion jälkeen:

    ```python
    def control_relay(client):
        print("Unsubscribing from telemetry")
        mqtt_client.unsubscribe(client_telemetry_topic)
    
        send_relay_command(client, True)
        time.sleep(water_time)
        send_relay_command(client, False)
    
        time.sleep(wait_time)
    
        print("Subscribing to telemetry")
        mqtt_client.subscribe(client_telemetry_topic)
    ```

    Tässä määritetään funktio, joka ohjaa relettä vaaditun ajoituksen mukaisesti. Aluksi se lopettaa telemetrian tilauksen, jotta mullan kosteutta koskevia viestejä ei käsitellä kastelun aikana. Seuraavaksi se lähettää komennon releen käynnistämiseksi. Sitten se odottaa `water_time` ennen kuin lähettää komennon releen sammuttamiseksi. Lopuksi se odottaa, että mullan kosteustasot vakiintuvat, `wait_time` sekuntia. Sen jälkeen se tilaa telemetrian uudelleen.

1. Muuta `handle_telemetry` funktio seuraavanlaiseksi:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Tämä koodi tarkistaa mullan kosteustason. Jos se on yli 450, multa tarvitsee kastelua, joten koodi kutsuu `control_relay` funktiota. Funktio suoritetaan erillisessä säikeessä taustalla.

1. Varmista, että IoT-laitteesi on käynnissä, ja suorita sitten tämä koodi. Muuta mullan kosteustasoja ja tarkkaile, mitä releelle tapahtuu: sen pitäisi käynnistyä 5 sekunniksi ja pysyä sitten sammutettuna vähintään 20 sekuntia. Se käynnistyy uudelleen vain, jos mullan kosteustaso ei ole riittävä.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Hyvä tapa testata tätä simuloidussa kastelujärjestelmässä on käyttää kuivaa multaa ja kaataa siihen vettä käsin releen ollessa päällä. Lopeta kaataminen, kun rele sammuu.

> 💁 Löydät tämän koodin [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) kansiosta.

> 💁 Jos haluat käyttää pumppua oikean kastelujärjestelmän rakentamiseen, voit käyttää [6 V:n vesipumppua](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) ja [USB-liitännällä varustettua virtalähdettä](https://www.adafruit.com/product/3628). Varmista, että pumpulle tuleva tai siitä lähtevä virta kulkee releen kautta.

---

## 🚀 Haaste

Keksitkö muita IoT-laitteita tai muita sähkölaitteita, joissa on samanlainen ongelma eli toimilaitteen vaikutuksen välittyminen anturille kestää hetken? Kotona tai koulussa on luultavasti muutama tällainen laite.

* Mitä ominaisuuksia ne mittaavat?
* Kuinka kauan ominaisuuden muuttuminen kestää toimilaitteen käytön jälkeen?
* Saako ominaisuus muuttua vaaditun arvon yli?
* Miten se voidaan tarvittaessa palauttaa vaadittuun arvoon?

## Luennon jälkeinen tietovisa

[Luennon jälkeinen tietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Kertaus ja itsenäinen opiskelu

* Lue lisää releistä, mukaan lukien niiden historiallisesta käytöstä puhelinkeskuksissa, [releitä käsittelevältä Wikipedian sivulta](https://wikipedia.org/wiki/Relay).

## Tehtävä

[Rakenna tehokkaampi kastelujakso](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->