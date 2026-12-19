# Configure o microfone e os alto-falantes - Wio Terminal

Nesta parte da lição, você adicionará um alto-falante ao Wio Terminal. O Wio Terminal já tem um microfone integrado, que pode ser usado para captar a fala.

## Hardware

O Wio Terminal já tem um microfone integrado, que pode ser usado para captar áudio para reconhecimento de fala.

![O microfone do Wio Terminal](../../../../../translated_images/pt-BR/wio-mic.3f8c843dbe8ad917.webp)

Para adicionar um alto-falante, você pode usar o [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). Esta é uma placa externa que contém 2 microfones MEMS, além de um conector para alto-falante e uma entrada para fones de ouvido.

![O ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/pt-BR/respeaker.f5d19d1c6b14ab16.webp)

Você precisará adicionar fones de ouvido, um alto-falante com conector de 3,5 mm ou um alto-falante com conexão JST, como o [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

Para conectar o ReSpeaker 2-Mics Pi Hat, você precisará de cabos jumper de 40 pinos (também chamados de macho-macho) .

> 💁 Se você sabe soldar, pode usar a [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) para conectar o ReSpeaker.

Você também precisará de um cartão SD para baixar e reproduzir áudio. O Wio Terminal só é compatível com cartões SD de até 16 GB, que precisam ser formatados como FAT32 ou exFAT.

### Tarefa - conecte o ReSpeaker Pi Hat

1. Com o Wio Terminal desligado, conecte o ReSpeaker 2-Mics Pi Hat ao Wio Terminal usando os cabos jumper e os soquetes GPIO na parte traseira do Wio Terminal:

    Os pinos devem ser conectados desta forma:

    ![Um diagrama dos pinos](../../../../../translated_images/pt-BR/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Posicione o ReSpeaker e o Wio Terminal com os soquetes GPIO voltados para cima e à esquerda.

1. Comece pelo soquete no canto superior esquerdo do soquete GPIO do ReSpeaker. Conecte um cabo jumper de pino a pino do soquete superior esquerdo do ReSpeaker ao soquete superior esquerdo do Wio Terminal.

1. Repita o procedimento até o fim dos soquetes GPIO do lado esquerdo. Certifique-se de que os pinos estejam bem encaixados.

    ![Um ReSpeaker com os pinos do lado esquerdo conectados aos pinos do lado esquerdo do Wio Terminal](../../../../../translated_images/pt-BR/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![Um ReSpeaker com os pinos do lado esquerdo conectados aos pinos do lado esquerdo do Wio Terminal](../../../../../translated_images/pt-BR/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Se os cabos jumper estiverem conectados em fitas, mantenha-os juntos: isso facilita garantir que todos os cabos sejam conectados na ordem correta.

1. Repita o processo usando os soquetes GPIO do lado direito do ReSpeaker e do Wio Terminal. Esses cabos precisam passar ao redor dos cabos que já estão conectados.

    ![Um ReSpeaker com os pinos do lado direito conectados aos pinos do lado direito do Wio Terminal](../../../../../translated_images/pt-BR/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![Um ReSpeaker com os pinos do lado direito conectados aos pinos do lado direito do Wio Terminal](../../../../../translated_images/pt-BR/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Se os cabos jumper estiverem conectados em fitas, separe-os em duas fitas. Passe uma de cada lado dos cabos já conectados.

    > 💁 Você pode usar fita adesiva para manter os pinos unidos em um bloco e ajudar a evitar que algum deles se solte enquanto você conecta todos.
    >
    > ![Os pinos presos com fita adesiva](../../../../../translated_images/pt-BR/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Você precisará adicionar um alto-falante.

    * Se estiver usando um alto-falante com cabo JST, conecte-o à porta JST do ReSpeaker.

      ![Um alto-falante conectado ao ReSpeaker com um cabo JST](../../../../../translated_images/pt-BR/respeaker-jst-speaker.a441d177809df945.webp)

    * Se estiver usando um alto-falante com conector de 3,5 mm ou fones de ouvido, conecte-os à entrada para fone de ouvido de 3,5 mm.

      ![Um alto-falante conectado ao ReSpeaker pela entrada para fone de ouvido de 3,5 mm](../../../../../translated_images/pt-BR/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Tarefa - prepare o cartão SD

1. Conecte o cartão SD ao computador usando um leitor externo, caso não tenha um slot para cartão SD.

1. Formate o cartão SD usando a ferramenta apropriada no computador e certifique-se de usar um sistema de arquivos FAT32 ou exFAT.

1. Insira o cartão SD no slot para cartão SD, no lado esquerdo do Wio Terminal, logo abaixo do botão liga/desliga. Certifique-se de que o cartão esteja totalmente inserido e encaixado — talvez seja necessário usar uma ferramenta fina ou outro cartão SD para empurrá-lo até o fim.

    ![Inserindo o cartão SD no slot abaixo do botão liga/desliga](../../../../../translated_images/pt-BR/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 Para ejetar o cartão SD, pressione-o levemente para dentro e ele será ejetado. Você precisará de uma ferramenta fina para fazer isso, como uma chave de fenda de ponta chata ou outro cartão SD.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->