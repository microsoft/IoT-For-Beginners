# Setați un cronometru și oferiți feedback vocal

![O schiță de ansamblu a acestei lecții](../../../../../translated_images/ro/lesson-23.f38483e1d4df4828.webp)

> Schiță realizată de [Nitya Narasimhan](https://github.com/nitya). Faceți clic pe imagine pentru a vedea o versiune mai mare.

## Test înainte de lecție

[Test înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Introducere

Asistenții inteligenți nu sunt dispozitive de comunicare cu sens unic. Vorbiți cu ei, iar aceștia vă răspund:

„Alexa, setează un cronometru de 3 minute”

„Bine, cronometrul este setat pentru 3 minute”

În ultimele 2 lecții ați învățat cum să transformați vorbirea în text și apoi să extrageți din acel text o solicitare de setare a cronometrului. În această lecție veți învăța cum să setați cronometrul pe dispozitivul IoT, să răspundeți utilizatorului cu un mesaj vocal care confirmă cronometrul și să îl alertați când timpul acestuia a expirat.

În această lecție vom aborda:

* [Conversia textului în vorbire](#text-to-speech)
* [Setarea cronometrului](#set-the-timer)
* [Conversia textului în vorbire](#convert-text-to-speech)

## Conversia textului în vorbire

Conversia textului în vorbire, după cum sugerează și numele, este procesul de transformare a textului în semnal audio care conține textul rostit. Principiul de bază este descompunerea cuvintelor din text în sunetele componente (cunoscute sub numele de foneme)și îmbinarea sunetelor respective, fie folosind înregistrări audio preînregistrate, fie sunete generate de modele de inteligență artificială.

![Cele trei etape ale sistemelor obișnuite de conversie a textului în vorbire](../../../../../translated_images/ro/tts-overview.193843cf3f5ee09f.webp)

Sistemele de conversie a textului în vorbire au, de obicei, 3 etape:

* Analiza textului
* Analiza lingvistică
* Generarea formei de undă

### Analiza textului

Analiza textului presupune preluarea textului furnizat și transformarea acestuia în cuvinte care pot fi folosite pentru a genera vorbire. De exemplu, dacă transformați „Hello world”, nu este necesară nicio analiză a textului: cele două cuvinte pot fi transformate în vorbire. Dacă aveți însă „1234”, acesta ar putea trebui transformat fie în cuvintele „O mie două sute treizeci și patru”, fie în „Unu, doi, trei, patru”, în funcție de context. Pentru „Am 1234 de mere”, forma potrivită ar fi „O mie două sute treizeci și patru”, dar pentru „Copilul a numărat 1234”, ar fi „Unu, doi, trei, patru”.

Cuvintele rezultate diferă nu doar în funcție de limbă, ci și de regiunea în care este vorbită limba respectivă. De exemplu, în engleza americană, 120 se spune „One hundred twenty”, iar în engleza britanică „One hundred and twenty”, folosindu-se „and” după sute.

✅ Alte exemple care necesită analiza textului includ „in” ca prescurtare pentru inch și „st” ca prescurtare pentru saint sau street. Vă puteți gândi la alte exemple din limba voastră de cuvinte ambigue în lipsa contextului?

După ce cuvintele au fost stabilite, acestea sunt trimise pentru analiza lingvistică.

### Analiza lingvistică

Analiza lingvistică descompune cuvintele în foneme. Fonemele depind nu doar de literele folosite, ci și de celelalte litere din cuvânt. De exemplu, în engleză, sunetul „a” din „car” este diferit de cel din „care”. Limba engleză are 44 de foneme diferite pentru cele 26 de litere ale alfabetului; unele litere au foneme comune, cum este același fonem de la începutul cuvintelor „circle” și „serpent”.

✅ Cercetați: care sunt fonemele limbii voastre?

După ce cuvintele au fost transformate în foneme, aceste foneme au nevoie de date suplimentare pentru a susține intonația, ajustând tonul sau durata în funcție de context. De exemplu, în engleză, creșterea înălțimii tonului poate transforma o propoziție într-o întrebare; un ton mai ridicat pentru ultimul cuvânt sugerează o întrebare.

De exemplu, propoziția „You have an apple” este o afirmație care spune că ai un măr. Dacă tonul crește la sfârșit, urcând pe cuvântul „apple”, propoziția devine întrebarea „You have an apple?”, prin care întrebi dacă ai un măr. Analiza lingvistică trebuie să folosească semnul întrebării de la final pentru a decide să ridice tonul.

După ce au fost generate fonemele, acestea pot fi trimise pentru generarea formei de undă, care produce semnalul audio.

### Generarea formei de undă

Primele sisteme electronice de conversie a textului în vorbire foloseau înregistrări audio individuale pentru fiecare fonem, ceea ce ducea la voci monotone, cu un sunet robotic. Analiza lingvistică genera foneme, care erau apoi încărcate dintr-o bază de date cu sunete și îmbinate pentru a crea semnalul audio.

✅ Cercetați: găsiți înregistrări audio din primele sisteme de sinteză vocală. Comparați-le cu sinteza vocală modernă, cum este cea folosită de asistenții inteligenți.

Generarea modernă a formei de undă folosește modele de învățare automată construite cu ajutorul învățării profunde (rețele neuronale foarte mari, care funcționează într-un mod similar neuronilor din creier) pentru a produce voci cu un sunet mai natural, imposibil de deosebit de cele umane.

> 💁 Unele dintre aceste modele de învățare automată pot fi reantrenate prin transfer de învățare pentru a suna ca niște persoane reale. Asta înseamnă că folosirea vocii ca sistem de securitate, o practică pe care băncile încearcă tot mai des să o adopte, nu mai este o idee bună, deoarece oricine are o înregistrare de câteva minute cu vocea ta te poate imita.

Aceste modele mari de învățare automată sunt antrenate să combine toate cele trei etape în sisteme de sinteză vocală cap-coadă.

## Setarea cronometrului

Pentru a seta cronometrul, dispozitivul IoT trebuie să apeleze punctul terminal REST pe care l-ați creat folosind cod fără server, apoi să folosească numărul de secunde rezultat pentru a seta un cronometru.

### Sarcină – apelați funcția fără server pentru a obține durata cronometrului

Urmați ghidul corespunzător pentru a apela punctul terminal REST de pe dispozitivul IoT și a seta un cronometru pentru durata necesară:

* [Arduino – Wio Terminal](wio-terminal-set-timer.md)
* [Calculator cu o singură placă – Raspberry Pi/Dispozitiv IoT virtual](single-board-computer-set-timer.md)

## Conversia textului în vorbire

Același serviciu vocal pe care l-ați folosit pentru a converti vorbirea în text poate fi folosit și pentru a converti textul înapoi în vorbire, care poate fi redată printr-un difuzor conectat la dispozitivul IoT. Textul de convertit este trimis serviciului vocal împreună cu tipul de semnal audio necesar (cum ar fi frecvența de eșantionare)iar acesta returnează date binare care conțin semnalul audio.

Când trimiteți această solicitare, o trimiteți folosind *Limbajul de marcare pentru sinteza vocală* (SSML), un limbaj de marcare bazat pe XML, destinat aplicațiilor de sinteză vocală. Acesta definește nu doar textul care trebuie convertit, ci și limba textului și vocea care trebuie folosită și poate chiar să specifice viteza, volumul și tonul pentru unele sau pentru toate cuvintele din text.

De exemplu, acest SSML definește o solicitare de convertire în vorbire a textului „Your 3 minute 5 second time has been set”, folosind o voce de engleză britanică numită `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 Majoritatea sistemelor de conversie a textului în vorbire oferă mai multe voci pentru diferite limbi, cu accentele corespunzătoare, cum ar fi o voce cu accent englezesc britanic și o voce cu accent englezesc neozeelandez.

### Sarcină – convertiți textul în vorbire

Urmați ghidul corespunzător pentru a converti textul în vorbire folosind dispozitivul IoT:

* [Arduino – Wio Terminal](wio-terminal-text-to-speech.md)
* [Calculator cu o singură placă – Raspberry Pi](pi-text-to-speech.md)
* [Calculator cu o singură placă – dispozitiv virtual](virtual-device-text-to-speech.md)

---

## 🚀 Provocare

SSML oferă modalități de a modifica felul în care sunt rostite cuvintele, cum ar fi accentuarea anumitor cuvinte, adăugarea de pauze sau schimbarea tonului. Încercați câteva dintre aceste opțiuni, trimițând diferite variante SSML de pe dispozitivul IoT și comparând rezultatul. Puteți citi mai multe despre SSML, inclusiv despre cum să modificați felul în care sunt rostite cuvintele, în [Limbajul de marcare pentru sinteza vocală (SSML) specificația Versiunea 1.1 a consorțiului World Wide Web](https://www.w3.org/TR/speech-synthesis11/).

## Test după lecție

[Test după lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Recapitulare și studiu individual

* Citiți mai multe despre sinteza vocală pe [pagina despre sinteza vocală de pe Wikipedia](https://wikipedia.org/wiki/Speech_synthesis)
* Citiți mai multe despre metodele prin care infractorii folosesc sinteza vocală pentru a fura, în articolul [de pe BBC News despre vocile false care îi ajută pe infractorii cibernetici să fure bani](https://www.bbc.com/news/technology-48908736)
* Aflați mai multe despre riscurile cu care se confruntă actorii vocali din cauza versiunilor sintetizate ale vocilor lor, în articolul [de pe Vice despre procesul TikTok care scoate în evidență felul în care inteligența artificială le face rău actorilor vocali](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Temă

[Anulați cronometrul](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->