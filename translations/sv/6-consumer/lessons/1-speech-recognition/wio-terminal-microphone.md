# Konfigurera mikrofonen och högtalarna – Wio Terminal

I den här delen av lektionen lägger du till en högtalare till din Wio Terminal. Wio Terminal har redan en inbyggd mikrofon som kan användas för att fånga upp tal.

## Hårdvara

Wio Terminal har redan en inbyggd mikrofon som kan användas för att fånga upp ljud för taligenkänning.

![Mikrofonen på Wio Terminal](../../../../../translated_images/sv/wio-mic.3f8c843dbe8ad917.webp)

För att lägga till en högtalare kan du använda [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). Det här är ett externt kort med två MEMS-mikrofoner samt en högtalarkontakt och ett hörlursuttag.

![ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/sv/respeaker.f5d19d1c6b14ab16.webp)

Du behöver ansluta antingen hörlurar, en högtalare med 3,5 mm-kontakt eller en högtalare med JST-anslutning, till exempel [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

För att ansluta ReSpeaker 2-Mics Pi Hat behöver du 40 stift-till-stift- (kallas även hane-till-hane-) bygelkablar.

> 💁 Om du är bekväm med att löda kan du använda [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) för att ansluta ReSpeaker.

Du behöver också ett SD-kort för att ladda ner och spela upp ljud. Wio Terminal stöder endast SD-kort på upp till 16 GB, och de måste vara formaterade med FAT32 eller exFAT.

### Uppgift – anslut ReSpeaker Pi Hat

1. Stäng av Wio Terminal och anslut ReSpeaker 2-Mics Pi Hat till Wio Terminal med bygelkablarna och GPIO-uttagen på baksidan av Wio Terminal:

    Stiften ska anslutas på följande sätt:

    ![Ett stiftdiagram](../../../../../translated_images/sv/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Placera ReSpeaker och Wio Terminal med GPIO-uttagen vända uppåt och på vänster sida.

1. Börja med uttaget längst upp till vänster på ReSpeakers GPIO-uttag. Anslut en stift-till-stift-bygelkabel från uttaget längst upp till vänster på ReSpeaker till uttaget längst upp till vänster på Wio Terminal.

1. Upprepa detta hela vägen ned längs GPIO-uttagen på vänster sida. Se till att stiften sitter ordentligt.

    ![En ReSpeaker där stiften på vänster sida är anslutna till stiften på vänster sida av Wio Terminal](../../../../../translated_images/sv/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![En ReSpeaker där stiften på vänster sida är anslutna till stiften på vänster sida av Wio Terminal](../../../../../translated_images/sv/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Om bygelkablarna sitter ihop i band ska du hålla dem tillsammans – det blir lättare att kontrollera att du har anslutit alla kablar i rätt ordning.

1. Upprepa processen med GPIO-uttagen på höger sida av ReSpeaker och Wio Terminal. Kablarna ska dras runt de kablar som redan sitter på plats.

    ![En ReSpeaker där stiften på höger sida är anslutna till stiften på höger sida av Wio Terminal](../../../../../translated_images/sv/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![En ReSpeaker där stiften på höger sida är anslutna till stiften på höger sida av Wio Terminal](../../../../../translated_images/sv/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Om bygelkablarna sitter ihop i band delar du upp dem i två band. Dra ett band på vardera sidan om de befintliga kablarna.

    > 💁 Du kan använda tejp för att hålla stiften samlade i ett block och förhindra att några lossnar medan du ansluter dem.
    >
    > ![Stiften fixerade med tejp](../../../../../translated_images/sv/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Du behöver ansluta en högtalare.

    * Om du använder en högtalare med en JST-kabel ansluter du den till JST-porten på ReSpeaker.

      ![En högtalare ansluten till ReSpeaker med en JST-kabel](../../../../../translated_images/sv/respeaker-jst-speaker.a441d177809df945.webp)

    * Om du använder en högtalare med 3,5 mm-kontakt eller hörlurar ansluter du dem till 3,5 mm-uttaget.

      ![En högtalare ansluten till ReSpeaker via 3,5 mm-uttaget](../../../../../translated_images/sv/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Uppgift – konfigurera SD-kortet

1. Anslut SD-kortet till datorn. Använd en extern kortläsare om datorn inte har en SD-kortplats.

1. Formatera SD-kortet med lämpligt verktyg på datorn och se till att använda filsystemet FAT32 eller exFAT.

1. Sätt in SD-kortet i SD-kortplatsen på vänster sida av Wio Terminal, strax nedanför strömbrytaren. Se till att kortet sitter helt inne och klickar på plats – du kan behöva ett tunt verktyg eller ett annat SD-kort för att trycka in det hela vägen.

    ![Sätta in SD-kortet i SD-kortplatsen nedanför strömbrytaren](../../../../../translated_images/sv/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 För att mata ut SD-kortet trycker du in det en aning, så matas det ut. Du behöver ett tunt verktyg för att göra detta, till exempel en spårskruvmejsel eller ett annat SD-kort.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->