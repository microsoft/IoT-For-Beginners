# Configurarea microfonului și a difuzoarelor - Wio Terminal

În această parte a lecției, vei adăuga un difuzor la Wio Terminal. Wio Terminal are deja un microfon încorporat, care poate fi folosit pentru a capta vorbirea.

## Hardware

Wio Terminal are deja un microfon încorporat, care poate fi folosit pentru a capta sunetul în vederea recunoașterii vorbirii.

![Microfonul de pe Wio Terminal](../../../../../translated_images/ro/wio-mic.3f8c843dbe8ad917.webp)

Pentru a adăuga un difuzor, poți folosi [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). Aceasta este o placă externă care conține 2 microfoane MEMS, precum și un conector pentru difuzor și o mufă pentru căști.

![ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/ro/respeaker.f5d19d1c6b14ab16.webp)

Va trebui să adaugi fie căști, fie un difuzor cu mufă de 3,5 mm, fie un difuzor cu o conexiune JST, precum [Difuzor mono închis - 2 W, 6 Ohmi](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

Pentru a conecta ReSpeaker 2-Mics Pi Hat, vei avea nevoie de cabluri jumper cu 40 de pini, (numite și cabluri tată-tată,) .

> 💁 Dacă te descurci cu lipitul, poți folosi [Placă adaptor Raspberry Pi Hat cu 40 de pini pentru Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) pentru a conecta ReSpeaker.

De asemenea, vei avea nevoie de un card SD pentru a descărca și reda fișiere audio. Wio Terminal acceptă numai carduri SD cu o capacitate de până la 16 GB, care trebuie formatate ca FAT32 sau exFAT.

### Sarcină - conectarea ReSpeaker Pi Hat

1. Cu Wio Terminal oprit, conectează ReSpeaker 2-Mics Pi Hat la Wio Terminal folosind cablurile jumper și mufele GPIO de pe spatele dispozitivului Wio Terminal:

    Pinii trebuie conectați în felul următor:

    ![O diagramă a pinilor](../../../../../translated_images/ro/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Așază ReSpeaker și Wio Terminal cu mufele GPIO orientate în sus și pe partea stângă.

1. Începe cu mufa din stânga sus a mufei GPIO de pe ReSpeaker. Conectează un cablu jumper tată-tată de la mufa din stânga sus a ReSpeaker la mufa din stânga sus a Wio Terminal.

1. Repetă acest lucru până la capătul mufelor GPIO din partea stângă. Asigură-te că pinii sunt fixați bine.

    ![Un ReSpeaker cu pinii din stânga conectați la pinii din stânga ai Wio Terminal](../../../../../translated_images/ro/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![Un ReSpeaker cu pinii din stânga conectați la pinii din stânga ai Wio Terminal](../../../../../translated_images/ro/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Dacă cablurile jumper sunt conectate în panglici, păstrează-le împreună - astfel este mai ușor să te asiguri că ai conectat toate cablurile în ordine.

1. Repetă procesul folosind mufele GPIO din partea dreaptă a ReSpeaker și Wio Terminal. Aceste cabluri trebuie să treacă pe lângă cablurile deja conectate.

    ![Un ReSpeaker cu pinii din dreapta conectați la pinii din dreapta ai Wio Terminal](../../../../../translated_images/ro/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![Un ReSpeaker cu pinii din dreapta conectați la pinii din dreapta ai Wio Terminal](../../../../../translated_images/ro/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Dacă cablurile jumper sunt conectate în panglici, separă-le în două panglici. Treci câte una pe fiecare parte a cablurilor existente.

    > 💁 Poți folosi bandă adezivă pentru a fixa pinii într-un bloc, astfel încât să nu se desprindă în timp ce îi conectezi pe toți.
    >
    > ![Pinii fixați cu bandă adezivă](../../../../../translated_images/ro/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Va trebui să adaugi un difuzor.

    * Dacă folosești un difuzor cu cablu JST, conectează-l la portul JST de pe ReSpeaker.

      ![Un difuzor conectat la ReSpeaker cu un cablu JST](../../../../../translated_images/ro/respeaker-jst-speaker.a441d177809df945.webp)

    * Dacă folosești un difuzor cu mufă de 3,5 mm sau căști, introdu-le în mufa de 3,5 mm.

      ![Un difuzor conectat la ReSpeaker prin mufa de 3,5 mm](../../../../../translated_images/ro/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Sarcină - configurarea cardului SD

1. Conectează cardul SD la computer, folosind un cititor extern dacă nu ai un slot pentru card SD.

1. Formatează cardul SD folosind instrumentul corespunzător de pe computer și asigură-te că folosești un sistem de fișiere FAT32 sau exFAT.

1. Introdu cardul SD în slotul pentru card SD din partea stângă a Wio Terminal, chiar sub butonul de pornire. Asigură-te că îl împingi până la capăt, până când se fixează cu un clic - s-ar putea să ai nevoie de o unealtă subțire sau de un alt card SD pentru a-l împinge până la capăt.

    ![Introducerea cardului SD în slotul aflat sub butonul de pornire](../../../../../translated_images/ro/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 Pentru a scoate cardul SD, trebuie să îl împingi puțin înăuntru, iar acesta va ieși. Vei avea nevoie de o unealtă subțire, cum ar fi o șurubelniță cu cap plat sau un alt card SD.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->