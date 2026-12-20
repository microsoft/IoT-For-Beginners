# Postavite mjerač vremena i pružite govornu povratnu informaciju

![Pregled ove lekcije u obliku sketchnotea](../../../../../translated_images/hr/lesson-23.f38483e1d4df4828.webp)

> Sketchnote izradio/la [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za veći prikaz.

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Uvod

Pametni pomoćnici nisu uređaji za jednosmjernu komunikaciju. Govorite im, a oni odgovaraju:

„Alexa, postavi mjerač vremena na 3 minute”

„U redu, mjerač vremena postavljen je na 3 minute”

U posljednje dvije lekcije naučili ste kako pretvoriti govor u tekst, a zatim iz tog teksta izdvojiti zahtjev za postavljanje mjerača vremena. U ovoj ćete lekciji naučiti kako postaviti mjerač vremena na IoT uređaju, usmeno potvrditi korisniku da je mjerač vremena postavljen te ga obavijestiti kada istekne.

U ovoj ćemo lekciji obraditi:

* [Pretvaranje teksta u govor](#text-to-speech)
* [Postavljanje mjerača vremena](#set-the-timer)
* [Pretvaranje teksta u govor](#convert-text-to-speech)

## Pretvaranje teksta u govor

Pretvaranje teksta u govor, kao što naziv govori, postupak je pretvaranja teksta u zvuk koji sadrži tekst izgovoren naglas. Osnovno je načelo razložiti riječi u tekstu na njihove sastavne glasove (poznate kao fonemi), a zatim spojiti zvukove tih glasova, bilo pomoću unaprijed snimljenih zvukova ili zvukova koje generiraju modeli umjetne inteligencije.

![Tri faze uobičajenih sustava za pretvaranje teksta u govor](../../../../../translated_images/hr/tts-overview.193843cf3f5ee09f.webp)

Sustavi za pretvaranje teksta u govor obično imaju tri faze:

* Analiza teksta
* Lingvistička analiza
* Generiranje zvučnog vala

### Analiza teksta

Analiza teksta obuhvaća preuzimanje zadanog teksta i njegovo pretvaranje u riječi koje se mogu upotrijebiti za generiranje govora. Primjerice, ako pretvarate „Hello world”, nije potrebna analiza teksta jer se te dvije riječi mogu pretvoriti u govor. No ako imate „1234”, to ćete možda morati pretvoriti u riječi „tisuću dvjesto trideset četiri” ili „jedan, dva, tri, četiri”, ovisno o kontekstu. U rečenici „Imam 1234 jabuke” to bi bilo „tisuću dvjesto trideset četiri”, a u rečenici „Dijete je izbrojilo 1234” bilo bi „jedan, dva, tri, četiri”.

Riječi koje se generiraju razlikuju se ne samo ovisno o jeziku nego i o njegovoj lokalnoj varijanti. Primjerice, u američkom engleskom 120 bi bilo „One hundred twenty”, a u britanskom engleskom „One hundred and twenty”, uz uporabu riječi „and” nakon stotica.

✅ Ostali primjeri koji zahtijevaju analizu teksta uključuju „in” kao kraticu za inč te „st” kao kraticu za sveca i ulicu. Možete li se sjetiti drugih primjera riječi u svom jeziku koje su bez konteksta dvosmislene?

Kad se odrede riječi, šalju se na lingvističku analizu.

### Lingvistička analiza

Lingvistička analiza rastavlja riječi na foneme. Fonemi ne ovise samo o upotrijebljenim slovima nego i o ostalim slovima u riječi. Primjerice, u engleskom se glas „a” u riječima „car” i „care” razlikuje. Engleski jezik ima 44 različita fonema za 26 slova abecede, a neke foneme dijeli više slova, primjerice isti fonem na početku riječi „circle” i „serpent”.

✅ Istražite: Koji su fonemi u vašem jeziku?

Nakon što se riječi pretvore u foneme, tim je fonemima potrebno dodati podatke za intonaciju, odnosno prilagoditi ton ili trajanje ovisno o kontekstu. Primjerice, u engleskom se povećanjem visine tona rečenica može pretvoriti u pitanje; viši ton posljednje riječi upućuje na pitanje.

Primjerice, rečenica „You have an apple” izjavna je rečenica koja govori da imate jabuku. Ako se visina tona povisi na kraju, na riječi „apple”, rečenica postaje pitanje „You have an apple?”, kojim se pita imate li jabuku. Lingvistička analiza mora upotrijebiti upitnik na kraju kako bi odlučila povisiti ton.

Kad se generiraju fonemi, mogu se poslati na generiranje zvučnog vala kako bi se stvorio zvučni izlaz.

### Generiranje zvučnog vala

Prvi elektronički sustavi za pretvaranje teksta u govor upotrebljavali su zasebnu zvučnu snimku za svaki fonem, zbog čega su glasovi zvučali vrlo monotono i robotski. Lingvistička analiza generirala bi foneme, koji bi se učitavali iz baze zvukova i spajali u zvuk.

✅ Istražite: Pronađite neke zvučne snimke ranih sustava za sintezu govora. Usporedite ih s modernom sintezom govora, primjerice onom koja se upotrebljava u pametnim pomoćnicima.

Za modernije generiranje zvučnih valova upotrebljavaju se modeli strojnog učenja izrađeni dubokim učenjem (vrlo velike neuronske mreže koje djeluju slično neuronima u mozgu) kako bi se stvorili prirodniji glasovi koje je teško razlikovati od ljudskih.

> 💁 Neki se od tih modela strojnog učenja mogu ponovno trenirati prijenosnim učenjem kako bi zvučali poput stvarnih ljudi. To znači da uporaba glasa kao sigurnosnog sustava, što sve više banaka pokušava uvesti, više nije dobra ideja jer vas svatko tko ima nekoliko minuta snimke vašeg glasa može oponašati.

Ti se veliki modeli strojnog učenja treniraju kako bi objedinili sva tri koraka u sustave za sintezu govora od početka do kraja.

## Postavljanje mjerača vremena

Da bi se postavio mjerač vremena, vaš IoT uređaj mora pozvati REST krajnju točku koju ste izradili pomoću koda bez poslužitelja, a zatim dobivenim brojem sekundi postaviti mjerač vremena.

### Zadatak – pozovite funkciju bez poslužitelja da biste dohvatili trajanje mjerača vremena

Slijedite odgovarajući vodič za pozivanje REST krajnje točke s IoT uređaja i postavljanje mjerača vremena na traženo trajanje:

* [Arduino – Wio Terminal](wio-terminal-set-timer.md)
* [Računalo s jednom pločom – Raspberry Pi/Virtualni IoT uređaj](single-board-computer-set-timer.md)

## Pretvaranje teksta u govor

Ista govorna usluga koju ste upotrijebili za pretvaranje govora u tekst može se upotrijebiti za pretvaranje teksta natrag u govor, koji se zatim može reproducirati putem zvučnika na vašem IoT uređaju. Tekst koji treba pretvoriti šalje se govornoj usluzi zajedno s vrstom potrebnog zvuka (primjerice frekvencijom uzorkovanja), a vraćaju se binarni podaci koji sadrže zvuk.

Kada šaljete taj zahtjev, upotrebljavate *jezik za označavanje sinteze govora* (SSML), jezik za označavanje temeljen na XML-u za aplikacije za sintezu govora. Njime se određuju tekst koji treba pretvoriti, jezik teksta i glas koji će se upotrijebiti, a može se definirati i brzina, glasnoća i visina tona za neke ili sve riječi u tekstu.

Primjerice, ovaj SSML definira zahtjev za pretvaranje teksta „Your 3 minute 5 second time has been set” u govor pomoću britanskog engleskog glasa pod nazivom `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 Većina sustava za pretvaranje teksta u govor ima više glasova za različite jezike, s odgovarajućim naglascima, primjerice britanski engleski glas s engleskim naglaskom i novozelandski engleski glas s novozelandskim naglaskom.

### Zadatak – pretvorite tekst u govor

Slijedite odgovarajući vodič za pretvaranje teksta u govor pomoću svog IoT uređaja:

* [Arduino – Wio Terminal](wio-terminal-text-to-speech.md)
* [Računalo s jednom pločom – Raspberry Pi](pi-text-to-speech.md)
* [Računalo s jednom pločom – virtualni uređaj](virtual-device-text-to-speech.md)

---

## 🚀 Izazov

SSML omogućuje promjenu načina izgovora riječi, primjerice naglašavanje određenih riječi, dodavanje stanki ili promjenu visine tona. Isprobajte neke od tih mogućnosti: pošaljite različite SSML primjere s IoT uređaja i usporedite izlaz. Više o SSML-u, uključujući promjenu načina izgovora riječi, možete pročitati u [Jezik za označavanje sinteze govora (SSML) specifikaciji verzije 1.1 konzorcija World Wide Web](https://www.w3.org/TR/speech-synthesis11/).

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Pregled i samostalno učenje

* Pročitajte više o sintezi govora na stranici [Wikipedijinoj stranici o sintezi govora](https://wikipedia.org/wiki/Speech_synthesis)
* Pročitajte više o načinima na koje kriminalci upotrebljavaju sintezu govora za krađu u članku [„Lažni glasovi pomažu kibernetičkim prevarantima da ukradu novac” na BBC-ju](https://www.bbc.com/news/technology-48908736)
* Saznajte više o rizicima s kojima se glasovni glumci suočavaju zbog sintetiziranih verzija svojih glasova u članku [„Ova tužba na TikToku pokazuje kako umjetna inteligencija uništava poslove glasovnih glumaca” na Viceu](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Zadatak

[Otkažite mjerač vremena](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->