# Recunoașterea vorbirii cu un dispozitiv IoT

![O prezentare generală a lecției sub formă de sketchnote](../../../../../translated_images/ro/lesson-21.e34de51354d6606f.webp)

> Sketchnote realizat de [Nitya Narasimhan](https://github.com/nitya). Faceți clic pe imagine pentru o versiune mai mare.

Acest videoclip oferă o prezentare generală a serviciului Azure Speech, un subiect abordat în această lecție:

[![Cum să începeți să utilizați resursa Speech din Cognitive Services de pe canalul YouTube Microsoft Azure](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Faceți clic pe imaginea de mai sus pentru a viziona un videoclip

## Chestionar înainte de lecție

[Chestionar înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Introducere

'Alexa, setează un cronometru de 12 minute'

'Alexa, care este starea cronometrului?'

'Alexa, setează un cronometru de 8 minute numit broccoli la abur'

Dispozitivele inteligente devin din ce în ce mai răspândite. Nu doar sub forma boxelor inteligente precum HomePod, Echo și Google Home, ci și integrate în telefoanele și ceasurile noastre, ba chiar și în corpurile de iluminat și termostate.

> 💁 Am cel puțin 19 dispozitive în casa mea care au asistenți vocali, și acestea sunt doar cele de care știu!

Controlul vocal sporește accesibilitatea, permițând persoanelor cu mobilitate redusă să interacționeze cu dispozitivele. Fie că este vorba de o dizabilitate permanentă, cum ar fi să te naști fără brațe, fie de dizabilități temporare, cum ar fi brațele rupte, sau de situația în care ai mâinile ocupate cu cumpărăturile ori cu copiii mici, posibilitatea de a ne controla locuințele cu vocea în loc să ne folosim mâinile deschide o lume de oportunități. Să strigi „Hei Siri, închide ușa garajului” în timp ce schimbi scutecul unui bebeluș și încerci să ții în frâu un copil neastâmpărat poate fi o îmbunătățire mică, dar eficientă, a vieții.

Una dintre cele mai populare utilizări ale asistenților vocali este setarea cronometrelor, în special a celor de bucătărie. Posibilitatea de a seta mai multe cronometre doar cu vocea este de mare ajutor în bucătărie — nu trebuie să te oprești din frământat aluatul sau amestecat supa și nici să-ți cureți mâinile de umplutura pentru găluște ca să folosești un cronometru fizic.

În această lecție vei învăța cum să integrezi recunoașterea vocală în dispozitivele IoT. Vei învăța despre microfoane ca senzori, cum să captezi sunetul cu ajutorul unui microfon conectat la un dispozitiv IoT și cum să folosești inteligența artificială pentru a transforma în text ceea ce se aude. Pe parcursul restului acestui proiect vei construi un cronometru inteligent de bucătărie, care poate seta cronometre prin voce și în mai multe limbi.

În această lecție vom aborda:

* [Microfoane](#microphones)
* [Captarea sunetului de pe dispozitivul IoT](#capture-audio-from-your-iot-device)
* [Vorbire în text](#speech-to-text)
* [Conversia vorbirii în text](#convert-speech-to-text)

## Microfoane

Microfoanele sunt senzori analogici care convertesc undele sonore în semnale electrice. Vibrațiile din aer fac ca unele componente ale microfonului să se miște foarte puțin, provocând mici variații ale semnalelor electrice. Aceste variații sunt apoi amplificate pentru a genera o ieșire electrică.

### Tipuri de microfoane

Există mai multe tipuri de microfoane:

* Dinamice — Microfoanele dinamice au un magnet atașat de o membrană mobilă, care se deplasează într-o bobină de sârmă și creează un curent electric. Acest lucru este opusul funcționării majorității difuzoarelor, care folosesc un curent electric pentru a deplasa un magnet într-o bobină de sârmă, mișcând o membrană pentru a produce sunet. Prin urmare, difuzoarele pot fi folosite ca microfoane dinamice, iar microfoanele dinamice pot fi folosite ca difuzoare. În dispozitive precum interfoanele, în care utilizatorul fie ascultă, fie vorbește, dar nu face ambele lucruri simultan, un singur dispozitiv poate funcționa atât ca difuzor, cât și ca microfon.

    Microfoanele dinamice nu au nevoie de alimentare pentru a funcționa; semnalul electric este creat în întregime de microfon.

    ![Patti Smith cântând într-un microfon Shure SM58 (de tip cardioid dinamic) microfon](../../../../../translated_images/ro/dynamic-mic.8babac890a2d80df.webp)

* Cu bandă — Microfoanele cu bandă sunt asemănătoare celor dinamice, cu excepția faptului că au o bandă metalică în locul unei membrane. Această bandă se mișcă într-un câmp magnetic, generând un curent electric. La fel ca microfoanele dinamice, cele cu bandă nu au nevoie de alimentare pentru a funcționa.

    ![Edmund Lowe, actor american, stând în fața unui microfon radio (etichetat pentru (NBC) Blue Network), ținând un scenariu, 1942](../../../../../translated_images/ro/ribbon-mic.eacc8e092c7441ca.webp)

* Cu condensator — Microfoanele cu condensator au o membrană subțire din metal și o placă posterioară metalică fixă. Se aplică electricitate ambelor componente, iar pe măsură ce membrana vibrează, sarcina statică dintre plăci se modifică, generând un semnal. Microfoanele cu condensator au nevoie de alimentare pentru a funcționa, numită *Alimentare fantomă*.

    ![Microfon cu condensator cu diafragmă mică C451B de la AKG Acoustics](../../../../../translated_images/ro/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS — Microfoanele cu sisteme microelectromecanice, sau MEMS, sunt microfoane integrate pe un cip. Au o membrană sensibilă la presiune, gravată pe un cip de siliciu, și funcționează într-un mod similar microfoanelor cu condensator. Aceste microfoane pot fi foarte mici și integrate în circuite.

    ![Un microfon MEMS pe o placă de circuit](../../../../../translated_images/ro/mems-microphone.80574019e1f5e4d9.webp)

    În imaginea de mai sus, cipul etichetat **LEFT** este un microfon MEMS, cu o membrană minusculă, lată de mai puțin de un milimetru.

✅ Documentează-te: Ce microfoane ai în jurul tău — în computer, telefon, căști sau alte dispozitive? Ce tip de microfoane sunt?

### Sunet digital

Sunetul este un semnal analogic care conține informații foarte detaliate. Pentru a converti acest semnal în format digital, sunetul trebuie eșantionat de multe mii de ori pe secundă.

> 🎓 Eșantionarea constă în convertirea semnalului audio într-o valoare digitală care reprezintă semnalul la un anumit moment.

![Grafic liniar care arată un semnal, cu puncte discrete la intervale fixe](../../../../../translated_images/ro/sampling.6f4fadb3f2d9dfe7.webp)

Sunetul digital este eșantionat folosind Pulse Code Modulation, sau PCM. PCM presupune citirea tensiunii semnalului și selectarea celei mai apropiate valori discrete de acea tensiune, folosind o dimensiune definită.

> 💁 Te poți gândi la PCM ca la versiunea pentru senzori a modulației în lățimea impulsurilor, sau PWM (PWM a fost abordată în [lecția 3 din proiectul introductiv](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). PCM convertește un semnal analogic în format digital, iar PWM convertește un semnal digital în format analogic.

De exemplu, majoritatea serviciilor de streaming muzical oferă sunet pe 16 sau 24 de biți. Asta înseamnă că convertesc tensiunea într-o valoare care încape într-un număr întreg de 16 sau 24 de biți. Sunetul pe 16 biți poate reprezenta valori între -32.768 și 32.767, iar cel pe 24 de biți, valori între −8.388.608 și 8.388.607. Cu cât numărul de biți este mai mare, cu atât eșantionul se apropie mai mult de ceea ce auzim cu adevărat.

> 💁 Poate ai auzit de sunetul pe 8 biți, adesea numit LoFi. Acesta este sunet eșantionat folosind doar 8 biți, deci cu valori între -128 și 127. Din cauza limitărilor hardware, primele sisteme audio pentru computere erau limitate la 8 biți, astfel că acest format este întâlnit adesea în jocurile retro.

Aceste eșantioane sunt prelevate de multe mii de ori pe secundă, folosind frecvențe de eșantionare bine definite, măsurate în KHz (mii de citiri pe secundă). Serviciile de streaming muzical folosesc 48KHz pentru majoritatea materialelor audio, dar unele formate audio „fără pierderi” folosesc până la 96KHz sau chiar 192KHz. Cu cât frecvența de eșantionare este mai mare, cu atât sunetul se apropie mai mult de original, până la un anumit punct. Se dezbate dacă oamenii pot sesiza diferența peste 48KHz.

✅ Documentează-te: Dacă folosești un serviciu de streaming muzical, ce frecvență și dimensiune de eșantionare utilizează? Dacă folosești CD-uri, care sunt frecvența și dimensiunea de eșantionare pentru sunetul de pe CD?

Există mai multe formate pentru datele audio. Probabil ai auzit de fișiere mp3 — date audio comprimate pentru a ocupa mai puțin spațiu fără pierderi de calitate. Sunetul necomprimat este adesea stocat într-un fișier WAV — un fișier cu un antet de 44 de octeți, urmat de date audio brute. Antetul conține informații precum frecvența de eșantionare (de exemplu, 16000 pentru 16KHz) și dimensiunea eșantionului (16 pentru 16 biți), precum și numărul de canale. După antet, fișierul WAV conține datele audio brute.

> 🎓 Canalele indică numărul de fluxuri audio diferite care alcătuiesc sunetul. De exemplu, pentru sunet stereo cu canale stâng și drept, ar exista 2 canale. Pentru sunet surround 7.1 într-un sistem home theater, ar fi 8.

### Dimensiunea datelor audio

Datele audio sunt relativ voluminoase. De exemplu, captarea sunetului necomprimat pe 16 biți la 16KHz (o frecvență suficient de bună pentru utilizarea cu un model de conversie a vorbirii în text), necesită 32KB de date pentru fiecare secundă de sunet:

* 16 biți înseamnă 2 octeți per eșantion (1 octet are 8 biți).
* 16KHz înseamnă 16.000 de eșantioane pe secundă.
* 16.000 × 2 octeți = 32.000 de octeți pe secundă.

Poate părea o cantitate mică de date, dar dacă folosești un microcontroler cu memorie limitată, poate fi mult. De exemplu, Wio Terminal are 192KB de memorie, care trebuie să stocheze codul programului și variabilele. Chiar dacă programul tău ar fi foarte mic, nu ai putea captura mai mult de 5 secunde de sunet.

Microcontrolerele pot accesa spațiu de stocare suplimentar, cum ar fi carduri SD sau memorie flash. Când construiești un dispozitiv IoT care captează sunet, trebuie să te asiguri că ai spațiu de stocare suplimentar și că programul scrie sunetul captat de microfon direct în acel spațiu; când îl trimiți în cloud, trebuie să transmiți datele din spațiul de stocare către cererea web. Astfel, eviți să rămâi fără memorie încercând să păstrezi simultan în memorie întregul bloc de date audio.

## Captarea sunetului de pe dispozitivul IoT

Dispozitivul tău IoT poate fi conectat la un microfon pentru a capta sunet, care va fi apoi convertit în text. Poate fi conectat și la difuzoare pentru a reda sunet. În lecțiile următoare, acestea vor fi folosite pentru a oferi feedback audio, dar este util să configurezi difuzoarele acum pentru a testa microfonul.

### Activitate — configurarea microfonului și a difuzoarelor

Urmează ghidul corespunzător pentru a configura microfonul și difuzoarele dispozitivului tău IoT:

* [Arduino — Wio Terminal](wio-terminal-microphone.md)
* [Computer cu o singură placă — Raspberry Pi](pi-microphone.md)
* [Computer cu o singură placă — dispozitiv virtual](virtual-device-microphone.md)

### Activitate — captarea sunetului

Urmează ghidul corespunzător pentru a capta sunet pe dispozitivul tău IoT:

* [Arduino — Wio Terminal](wio-terminal-audio.md)
* [Computer cu o singură placă — Raspberry Pi](pi-audio.md)
* [Computer cu o singură placă — dispozitiv virtual](virtual-device-audio.md)

## Vorbire în text

Conversia vorbirii în text, sau recunoașterea vocală, presupune folosirea inteligenței artificiale pentru a converti în text cuvintele dintr-un semnal audio.

### Modele de recunoaștere vocală

Pentru a converti vorbirea în text, eșantioanele semnalului audio sunt grupate și introduse într-un model de învățare automată bazat pe o rețea neuronală recurentă (RNN). Acesta este un tip de model de învățare automată care poate folosi datele anterioare pentru a lua o decizie privind datele primite. De exemplu, RNN ar putea detecta într-un bloc de eșantioane audio sunetul „Hel”, iar când primește un alt bloc pe care îl identifică drept sunetul „lo”, îl poate combina cu sunetul anterior, poate constata că „Hello” este un cuvânt valid și îl poate selecta ca rezultat.

Modelele de învățare automată acceptă întotdeauna date de aceeași dimensiune. Clasificatorul de imagini pe care l-ai construit într-o lecție anterioară redimensionează imaginile la o dimensiune fixă și le procesează. La fel se întâmplă și cu modelele de vorbire: acestea trebuie să proceseze segmente audio de dimensiune fixă. Modelele de vorbire trebuie să poată combina rezultatele mai multor predicții pentru a obține răspunsul, astfel încât să poată distinge între „Hi” și „Highway” sau între „flock” și „floccinaucinihilipilification”.

Modelele de vorbire sunt suficient de avansate și pentru a înțelege contextul și a corecta cuvintele detectate pe măsură ce procesează mai multe sunete. De exemplu, dacă spui „I went to the shops to get two bananas and an apple too”, vei folosi trei cuvinte care sună la fel, dar se scriu diferit — to, two și too. Modelele de vorbire pot înțelege contextul și pot folosi ortografia potrivită pentru cuvânt.

> 💁 Unele servicii de recunoaștere vocală permit personalizarea pentru a funcționa mai bine în medii zgomotoase, precum fabricile, sau cu termeni specifici unui domeniu, precum denumirile substanțelor chimice. Aceste personalizări sunt antrenate cu înregistrări audio de exemplu și transcrieri și folosesc învățarea prin transfer, la fel ca atunci când ai antrenat un clasificator de imagini folosind doar câteva imagini într-o lecție anterioară.

### Confidențialitate

Când folosești conversia vorbirii în text pe un dispozitiv IoT destinat consumatorilor, confidențialitatea este extrem de importantă. Aceste dispozitive ascultă permanent sunetul, așa că nu vrei ca tot ce spui să fie trimis în cloud și convertit în text. Pe lângă faptul că ar consuma multă lățime de bandă la internet, acest lucru ar avea implicații grave asupra confidențialității, mai ales când unii producători de dispozitive inteligente selectează aleatoriu înregistrări audio pentru ca [oameni să le verifice în raport cu textul generat, pentru a contribui la îmbunătățirea modelului](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Vrei ca dispozitivul tău inteligent să trimită sunet în cloud pentru procesare doar când îl folosești, nu când detectează sunete în locuința ta, care ar putea include ședințe private sau conversații intime. Majoritatea dispozitivelor inteligente funcționează cu un *cuvânt de activare*, o expresie-cheie precum „Alexa”, „Hey Siri” sau „OK Google”, care face dispozitivul să se „activeze” și să asculte ce spui până când detectează o pauză în vorbire, semn că ai terminat de vorbit cu dispozitivul.

> 🎓 Detectarea cuvântului de activare este cunoscută și ca *Detectarea cuvintelor-cheie* sau *Recunoașterea cuvintelor-cheie*.

Aceste cuvinte de activare sunt detectate pe dispozitiv, nu în cloud. Aceste dispozitive inteligente au modele AI mici, care rulează pe dispozitiv și ascultă cuvântul de activare; când acesta este detectat, încep să transmită audio-ul în cloud pentru recunoaștere. Aceste modele sunt foarte specializate și ascultă doar cuvântul de activare.

> 💁 Unele companii de tehnologie adaugă mai multe funcții de protecție a confidențialității dispozitivelor lor și efectuează o parte din conversia vorbirii în text pe dispozitiv. Apple a anunțat că, odată cu actualizările din 2021 pentru iOS și macOS, va accepta conversia vorbirii în text pe dispozitiv și va putea gestiona multe solicitări fără a folosi cloud-ul. Acest lucru este posibil datorită procesoarelor puternice din dispozitivele lor, care pot rula modele ML.

✅ Ce credeți despre implicațiile privind confidențialitatea și etica ale stocării în cloud a audio-ului trimis? Ar trebui stocat acest audio și, dacă da, cum? Credeți că utilizarea înregistrărilor în scopul aplicării legii reprezintă un compromis justificat pentru pierderea confidențialității?

Detectarea cuvântului de activare folosește de obicei o tehnică numită TinyML, care presupune conversia modelelor ML astfel încât să poată rula pe microcontrolere. Aceste modele au dimensiuni mici și consumă foarte puțină energie.

Pentru a evita complexitatea antrenării și utilizării unui model pentru cuvinte de activare, temporizatorul inteligent pe care îl construiți în această lecție va folosi un buton pentru a porni recunoașterea vorbirii.

> 💁 Dacă doriți să încercați să creați un model de detectare a cuvintelor de activare care să ruleze pe Wio Terminal sau Raspberry Pi, consultați acest [tutorial Edge Impulse despre răspunsul la vocea dvs.](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Dacă doriți să folosiți computerul pentru acest lucru, puteți încerca [ghidul de pornire rapidă pentru Custom Keyword din documentația Microsoft](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Conversia vorbirii în text

![Sigla Speech services](../../../../../translated_images/ro/azure-speech-logo.a1f08c4befb0159f.webp)

La fel ca în cazul clasificării imaginilor dintr-un proiect anterior, există servicii AI predefinite care pot prelua vorbirea sub forma unui fișier audio și o pot converti în text. Un astfel de serviciu este Speech Service, parte din Cognitive Services, un set de servicii AI predefinite pe care le puteți folosi în aplicațiile dvs.

### Sarcină - configurați o resursă AI pentru vorbire

1. Creați un grup de resurse pentru acest proiect numit `smart-timer`

1. Folosiți următoarea comandă pentru a crea o resursă gratuită pentru vorbire:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Înlocuiți `<location>` cu locația pe care ați folosit-o la crearea grupului de resurse.

1. Veți avea nevoie de o cheie API pentru a accesa resursa pentru vorbire din codul dvs. Rulați următoarea comandă pentru a obține cheia:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Copiați una dintre chei.

### Sarcină - convertiți vorbirea în text

Parcurgeți ghidul relevant pentru a converti vorbirea în text pe dispozitivul IoT:

* [Arduino - Wio Terminal](wio-terminal-speech-to-text.md)
* [Computer cu o singură placă - Raspberry Pi](pi-speech-to-text.md)
* [Computer cu o singură placă - dispozitiv virtual](virtual-device-speech-to-text.md)

---

## 🚀 Provocare

Recunoașterea vorbirii există de mult timp și se îmbunătățește continuu. Cercetați capacitățile actuale și comparați evoluția lor în timp, inclusiv precizia transcrierilor automate în raport cu cele realizate de oameni.

Ce credeți că ne rezervă viitorul în domeniul recunoașterii vorbirii?

## Chestionar de după lecție

[Chestionar de după lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Recapitulare și studiu individual

* Citiți despre diferitele tipuri de microfoane și despre modul lor de funcționare în articolul [„Care este diferența dintre microfoanele dinamice și cele cu condensator?” de pe Musician's HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Aflați mai multe despre serviciul Speech din Cognitive Services în [documentația serviciului Speech de pe Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Citiți despre detectarea cuvintelor-cheie în [documentația despre recunoașterea cuvintelor-cheie de pe Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Temă

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->