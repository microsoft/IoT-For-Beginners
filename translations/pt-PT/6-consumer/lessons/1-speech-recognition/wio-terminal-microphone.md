# Configurar o microfone e os altifalantes - Wio Terminal

Nesta parte da lição, vai configurar o microfone e os altifalantes do Wio Terminal. O Wio Terminal já tem um microfone incorporado, que pode ser usado para captar voz.

## Hardware

O Wio Terminal já tem um microfone incorporado, que pode ser usado para captar áudio para o reconhecimento de voz.

![O microfone do Wio Terminal](../../../../../translated_images/pt-PT/wio-mic.3f8c843dbe8ad917.webp)

Para adicionar um altifalante, pode usar o [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). Trata-se de uma placa externa que inclui 2 microfones MEMS, bem como um conector para altifalante e uma entrada para auscultadores.

![O ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/pt-PT/respeaker.f5d19d1c6b14ab16.webp)

Terá de adicionar auscultadores, um altifalante com uma ficha de 3,5 mm ou um altifalante com uma ligação JST, como o [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

Para ligar o ReSpeaker 2-Mics Pi Hat, precisará de cabos jumper de 40 pinos, (também denominados macho-macho,) .

> 💁 Se estiver à vontade a soldar, pode usar a [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) para ligar o ReSpeaker.

Também precisará de um cartão SD para transferir e reproduzir áudio. O Wio Terminal só suporta cartões SD até 16 GB, que têm de estar formatados em FAT32 ou exFAT.

### Tarefa - ligar o ReSpeaker Pi Hat

1. Com o Wio Terminal desligado, ligue o ReSpeaker 2-Mics Pi Hat ao Wio Terminal usando os cabos jumper e as tomadas GPIO na parte de trás do Wio Terminal:

    Os pinos têm de ser ligados desta forma:

    ![Um diagrama dos pinos](../../../../../translated_images/pt-PT/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Coloque o ReSpeaker e o Wio Terminal com as tomadas GPIO viradas para cima e do lado esquerdo.

1. Comece pela tomada no canto superior esquerdo das tomadas GPIO do ReSpeaker. Ligue um cabo jumper pino a pino entre a tomada do canto superior esquerdo do ReSpeaker e a tomada do canto superior esquerdo do Wio Terminal.

1. Repita o processo até ao fim das tomadas GPIO do lado esquerdo. Certifique-se de que os pinos estão bem encaixados.

    ![Um ReSpeaker com os pinos do lado esquerdo ligados aos pinos do lado esquerdo do Wio Terminal](../../../../../translated_images/pt-PT/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![Um ReSpeaker com os pinos do lado esquerdo ligados aos pinos do lado esquerdo do Wio Terminal](../../../../../translated_images/pt-PT/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Se os seus cabos jumper estiverem ligados em fita, mantenha-os juntos: assim será mais fácil garantir que ligou todos os cabos pela ordem correta.

1. Repita o processo usando as tomadas GPIO do lado direito do ReSpeaker e do Wio Terminal. Estes cabos têm de passar à volta dos cabos que já estão colocados.

    ![Um ReSpeaker com os pinos do lado direito ligados aos pinos do lado direito do Wio Terminal](../../../../../translated_images/pt-PT/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![Um ReSpeaker com os pinos do lado direito ligados aos pinos do lado direito do Wio Terminal](../../../../../translated_images/pt-PT/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Se os seus cabos jumper estiverem ligados em fita, divida-os em duas fitas. Passe uma por cada lado dos cabos já colocados.

    > 💁 Pode usar fita-cola para manter os pinos unidos num bloco e evitar que algum se solte enquanto os liga.
    >
    > ![Os pinos presos com fita-cola](../../../../../translated_images/pt-PT/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Terá de adicionar um altifalante.

    * Se estiver a usar um altifalante com um cabo JST, ligue-o à porta JST do ReSpeaker.

      ![Um altifalante ligado ao ReSpeaker com um cabo JST](../../../../../translated_images/pt-PT/respeaker-jst-speaker.a441d177809df945.webp)

    * Se estiver a usar um altifalante com uma ficha de 3,5 mm ou auscultadores, ligue-os à entrada de 3,5 mm.

      ![Um altifalante ligado ao ReSpeaker através da entrada de 3,5 mm](../../../../../translated_images/pt-PT/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Tarefa - preparar o cartão SD

1. Ligue o cartão SD ao computador, usando um leitor externo se não tiver uma ranhura para cartões SD.

1. Formate o cartão SD com a ferramenta adequada no computador, certificando-se de que usa um sistema de ficheiros FAT32 ou exFAT.

1. Insira o cartão SD na ranhura para cartões SD do lado esquerdo do Wio Terminal, logo abaixo do botão de alimentação. Certifique-se de que o cartão está totalmente inserido e encaixa com um clique. Poderá precisar de uma ferramenta fina ou de outro cartão SD para o empurrar até ao fim.

    ![Inserir o cartão SD na ranhura abaixo do interruptor de alimentação](../../../../../translated_images/pt-PT/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 Para ejetar o cartão SD, empurre-o ligeiramente para dentro e este será ejetado. Precisará de uma ferramenta fina para o fazer, como uma chave de fendas de ponta plana ou outro cartão SD.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->