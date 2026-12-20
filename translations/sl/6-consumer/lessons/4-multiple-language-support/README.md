# Podpora za več jezikov

![Pregled te lekcije v obliki vizualnih zapiskov](../../../../../translated_images/sl/lesson-24.4246968ed058510a.webp)

> Vizualne zapiske je pripravila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

Ta videoposnetek podaja pregled govornih storitev Azure. Obravnava pretvorbo govora v besedilo in besedila v govor iz prejšnjih lekcij ter prevajanje govora, ki je tema te lekcije:

[![Prepoznavanje govora z nekaj vrsticami Pythona na dogodku Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Kliknite zgornjo sliko za ogled videoposnetka

## Kviz pred lekcijo

[Kviz pred lekcijo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Uvod

V zadnjih treh lekcijah ste se naučili pretvarjati govor v besedilo, uporabljati razumevanje jezika in pretvarjati besedilo v govor, pri čemer vse to poganja umetna inteligenca. Drugo področje človeške komunikacije, pri katerem lahko pomaga umetna inteligenca, je prevajanje jezikov – pretvarjanje iz enega jezika v drugega, na primer iz angleščine v francoščino.

V tej lekciji se boste naučili uporabljati umetno inteligenco za prevajanje besedila, kar bo vašemu pametnemu časovniku omogočilo interakcijo z uporabniki v več jezikih.

V tej lekciji bomo obravnavali:

* [Prevajanje besedila](#translate-text)
* [Prevajalske storitve](#translation-services)
* [Ustvarjanje vira Translator](#create-a-translator-resource)
* [Podpora za več jezikov v aplikacijah s prevodi](#support-multiple-languages-in-applications-with-translations)
* [Prevajanje besedila s storitvijo umetne inteligence](#translate-text-using-an-ai-service)

> 🗑 To je zadnja lekcija tega projekta, zato po zaključku te lekcije in naloge ne pozabite odstraniti svojih storitev v oblaku. Za dokončanje naloge jih boste potrebovali, zato jo najprej dokončajte.
>
> Po potrebi si oglejte [vodnik za čiščenje projekta](../../../clean-up.md) za navodila, kako to storiti.

## Prevajanje besedila

Prevajanje besedila je raziskovalni problem računalništva že več kot 70 let. Šele zdaj, zahvaljujoč napredku umetne inteligence in računalniške zmogljivosti, se približuje rešitvi, ki je skoraj tako dobra kot človeški prevajalci.

> 💁 Njegove začetke lahko zasledimo še dlje v preteklost, vse do [Al-Kindija](https://wikipedia.org/wiki/Al-Kindi), arabskega kriptografa iz 9. stoletja, ki je razvil tehnike za prevajanje jezikov

### Strojno prevajanje

Prevajanje besedila se je začelo kot tehnologija, znana kot strojno prevajanje (SP), ki omogoča prevajanje med različnimi jezikovnimi pari. Strojno prevajanje deluje tako, da besede v enem jeziku nadomešča z besedami v drugem, pri tem pa uporablja dodatne tehnike za izbiro pravilnega prevoda besednih zvez ali delov stavkov, kadar preprosto prevajanje besedo za besedo nima smisla.

> 🎓 Prevajalci, ki omogočajo prevajanje iz enega jezika v drugega, podpirajo tako imenovane *jezikovne pare*. Različna orodja podpirajo različne jezikovne pare, podpora pa morda ni popolna. Prevajalnik lahko na primer podpira angleščino in španščino kot jezikovni par ter španščino in italijanščino kot jezikovni par, ne pa angleščine in italijanščine.

Primer: angleški pozdrav »Hello world« lahko v francoščino prevedemo z zamenjavo: »Hello« z »Bonjour« in »world« z »le monde«. Tako dobimo pravilen prevod »Bonjour le monde«.

Zamenjave ne delujejo, kadar različni jeziki isto stvar izražajo na različne načine. Angleški stavek »My name is Jim« se na primer v francoščino prevede kot »Je m'appelle Jim«, kar dobesedno pomeni »Kličem se Jim«. »Je« v francoščini pomeni »jaz«, »moi« pa »mene«, vendar se zaradi naslednjega glagola, ki se začne s samoglasnikom, združi z njim in postane »m'«. »Appelle« pomeni »klicati«, »Jim« pa se ne prevede, ker je ime in ne beseda, ki bi jo bilo mogoče prevesti. Težavo predstavlja tudi besedni red: preprosta zamenjava v stavku »Je m'appelle Jim« bi dala »Jaz se kličem Jim«, kar ima drugačen besedni red kot angleški stavek.

> 💁 Nekatere besede se nikoli ne prevajajo – moje ime je Jim ne glede na jezik, v katerem se predstavim. Pri prevajanju v jezike z drugačnimi abecedami ali črkami za različne glasove je besede mogoče *prečrkovati*, tako, da izberemo črke ali znake, ki ustvarijo ustrezen glas, podoben izgovorjavi izvirne besede.

Težave pri prevajanju povzročajo tudi idiomi. To so besedne zveze, katerih splošno razumljeni pomen se razlikuje od dobesednega pomena besed. Angleški idiom »I've got ants in my pants« na primer ne pomeni dobesedno, da imam mravlje v oblačilih, temveč da sem nemiren. Če bi ga prevedli v nemščino, bi zmedli poslušalca, saj se nemška različica glasi »V zadnjici imam čmrlje«.

> 💁 Različna okolja prinašajo dodatne zaplete. V idiomu »ants in your pants« beseda »pants« v ameriški angleščini pomeni hlače, v britanski angleščini pa spodnje perilo.

✅ Če govorite več jezikov, se spomnite nekaj besednih zvez, ki jih ni mogoče neposredno prevesti

Sistemi za strojno prevajanje se opirajo na obsežne zbirke pravil, ki opisujejo prevajanje določenih besednih zvez in idiomov, ter na statistične metode, ki med možnimi možnostmi izberejo ustrezne prevode. Te statistične metode uporabljajo ogromne zbirke del, ki so jih ljudje prevedli v več jezikov, in tako izberejo najverjetnejši prevod. Ta tehnika se imenuje *statistično strojno prevajanje*. Nekateri od teh sistemov uporabljajo vmesne jezikovne predstavitve, ki omogočajo prevod iz enega jezika v vmesnega, nato pa iz vmesnega v drug jezik. Tako dodajanje jezikov zahteva prevajanje v vmesni jezik in iz njega, ne pa prevajanja v vse druge jezike in iz njih.

### Nevronsko prevajanje

Nevronsko prevajanje uporablja zmogljivosti umetne inteligence za prevajanje. Običajno se z enim modelom prevajajo celi stavki. Ti modeli se učijo na ogromnih zbirkah podatkov, ki so jih prevedli ljudje, na primer na spletnih straneh, knjigah in dokumentih Združenih narodov.

Modeli nevronskega prevajanja so običajno manjši od modelov strojnega prevajanja, saj ne potrebujejo ogromnih zbirk besednih zvez in idiomov. Sodobne storitve umetne inteligence za prevajanje pogosto združujejo več tehnik, med njimi statistično strojno in nevronsko prevajanje.

Za noben jezikovni par ne obstaja popoln prevod ena proti ena. Različni prevajalski modeli bodo glede na podatke, uporabljene za njihovo učenje, ustvarili nekoliko različne rezultate. Prevodi niso vedno simetrični: če stavek prevedete iz enega jezika v drugega in nato nazaj v prvi jezik, je lahko končni stavek nekoliko drugačen.

✅ Preizkusite različne spletne prevajalnike, na primer [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), ali Applovo aplikacijo Translate. Primerjajte prevode nekaj stavkov. Poskusite tudi prevesti besedilo z enim prevajalnikom in nato dobljeni prevod nazaj z drugim.

## Prevajalske storitve

Za prevajanje govora in besedila lahko v svojih aplikacijah uporabite več storitev umetne inteligence.

### Govorjena storitev v okviru Kognitivnih storitev

![Logotip govorne storitve](../../../../../translated_images/sl/azure-speech-logo.a1f08c4befb0159f.webp)

Govorna storitev, ki ste jo uporabljali v zadnjih nekaj lekcijah, omogoča prevajanje prepoznanega govora. Pri prepoznavanju govora lahko zahtevate ne samo besedilo govora v istem jeziku, temveč tudi v drugih jezikih.

> 💁 To je na voljo samo v SDK-ju za govor; API REST nima vgrajene funkcije prevajanja.

### Storitev Translator v okviru Kognitivnih storitev

![Logotip storitve Translator](../../../../../translated_images/sl/azure-translator-logo.c6ed3a4a433edfd2.webp)

Storitev Translator je namenska prevajalska storitev, ki lahko prevede besedilo iz enega jezika v enega ali več ciljnih jezikov. Poleg prevajanja podpira številne dodatne funkcije, vključno s prikrivanjem kletvic. Omogoča tudi, da določite poseben prevod za določeno besedo ali stavek, obravnavate izraze, ki jih ne želite prevesti, ali uporabite določen, uveljavljen prevod.

Če na primer stavek »I have a Raspberry Pi«, ki se nanaša na enoploščni računalnik, prevedete v drug jezik, denimo francoščino, želite ime »Raspberry Pi« ohraniti nespremenjeno in ga ne prevesti. Tako dobite »J’ai un Raspberry Pi« namesto »J’ai une pi aux framboises«.

## Ustvarjanje vira Translator

Za to lekcijo potrebujete vir Translator. Za prevajanje besedila boste uporabili API REST.

### Naloga – ustvarite vir Translator

1. V terminalu ali ukaznem pozivu zaženite naslednji ukaz, da ustvarite vir Translator v svoji `smart-timer` skupini virov.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Zamenjajte `<location>` z lokacijo, ki ste jo uporabili pri ustvarjanju skupine virov.

1. Pridobite ključ za storitev Translator:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Kopirajte enega od ključev.

## Podpora za več jezikov v aplikacijah s prevodi

V idealnem svetu bi morala vaša aplikacija razumeti čim več različnih jezikov – od prepoznavanja govora do razumevanja jezika in odgovarjanja z govorom. To zahteva veliko dela, zato lahko prevajalske storitve pospešijo razvoj in uvedbo vaše aplikacije.

![Arhitektura pametnega časovnika, ki prevaja iz japonščine v angleščino, obdeluje besedilo v angleščini in ga nato prevede nazaj v japonščino](../../../../../translated_images/sl/translated-smart-timer.08ac20057fdc5c37.webp)

Predstavljajte si, da izdelujete pametni časovnik, ki vse opravi v angleščini: razume govorjeno angleščino in ga pretvori v besedilo, razumevanje jezika izvaja v angleščini, oblikuje odgovore v angleščini in nanje odgovarja z angleškim govorom. Če bi želeli dodati podporo za japonščino, bi lahko najprej prevedli govorjeno japonščino v angleško besedilo, nato ohranili jedro aplikacije nespremenjeno, besedilo odgovora pa pred govorjenjem prevedli v japonščino. Tako bi lahko hitro dodali podporo za japonščino, pozneje pa razširili aplikacijo tako, da bi japonščino podpirala od začetka do konca.

> 💁 Slaba stran zanašanja na strojno prevajanje je, da različni jeziki in kulture iste stvari izražajo na različne načine, zato prevod morda ne bo ustrezal izrazu, ki ga pričakujete.

Strojno prevajanje odpira tudi možnosti za aplikacije in naprave, ki sproti prevajajo vsebino, ki jo ustvarijo uporabniki. V znanstveni fantastiki se pogosto pojavljajo »univerzalni prevajalniki«, naprave, ki lahko prevajajo tuje jezike v (običajno) ameriško angleščino. Če odmislimo nezemljane, so te naprave manj znanstvena fantastika in bolj znanstveno dejstvo. Že obstajajo aplikacije in naprave, ki s kombinacijo govornih in prevajalskih storitev sproti prevajajo govor in pisno besedilo.

Primer je [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) – aplikacija za mobilne telefone, predstavljena v tem videoposnetku:

[![Funkcija Microsoft Translator v živo v uporabi](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Kliknite zgornjo sliko za ogled videoposnetka

Predstavljajte si, da bi imeli tako napravo na voljo, zlasti med potovanjem ali pogovorom z ljudmi, katerih jezika ne poznate. Samodejne prevajalske naprave na letališčih ali v bolnišnicah bi bistveno izboljšale dostopnost.

✅ Raziščite: Ali so na voljo komercialne prevajalske naprave IoT? Kaj pa prevajalske zmogljivosti, vgrajene v pametne naprave?

> 👽 Čeprav še nimamo pravih univerzalnih prevajalnikov, ki bi nam omogočili pogovor z nezemljani, [Microsoft Translator podpira klingonščino](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Prevajanje besedila s storitvijo umetne inteligence

Prevajalsko zmogljivost lahko svojemu pametnemu časovniku dodate s storitvijo umetne inteligence.

### Naloga – prevajanje besedila s storitvijo umetne inteligence

Upoštevajte ustrezna navodila za prevajanje besedila v napravi IoT:

* [Arduino – Wio Terminal](wio-terminal-translate-speech.md)
* [Enoploščni računalnik – Raspberry Pi](pi-translate-speech.md)
* [Enoploščni računalnik – navidezna naprava](virtual-device-translate-speech.md)

---

## 🚀 Izziv

Kako lahko strojno prevajanje koristi drugim aplikacijam IoT, ne le pametnim napravam? Razmislite o različnih načinih, kako lahko prevajanje pomaga, ne samo pri govorjenih besedah, temveč tudi pri besedilu.

## Kviz po lekciji

[Kviz po lekciji](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Pregled in samostojno učenje

* Več o strojnem prevajanju preberite na strani [Strojno prevajanje v Wikipediji](https://wikipedia.org/wiki/Machine_translation)
* Več o nevronskem strojnem prevajanju preberite na strani [Nevronsko strojno prevajanje v Wikipediji](https://wikipedia.org/wiki/Neural_machine_translation)
* Seznam podprtih jezikov govornih storitev Microsofta si oglejte v dokumentaciji [Podpora za jezike in glasove za govorno storitev na Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Naloga

[Izdelajte univerzalni prevajalnik](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->