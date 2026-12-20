# Capturer de l’audio - Wio Terminal

Dans cette partie de la leçon, vous allez écrire du code pour capturer de l’audio sur votre Wio Terminal. La capture audio sera contrôlée par l’un des boutons situés sur le dessus du Wio Terminal.

## Programmer l’appareil pour capturer de l’audio

Vous pouvez capturer de l’audio à partir du microphone à l’aide de code C++. Le Wio Terminal ne dispose que de 192 Ko de RAM, ce qui ne suffit pas pour capturer plus de quelques secondes d’audio. Il dispose également de 4 Mo de mémoire flash, qui peut donc être utilisée à la place pour enregistrer l’audio capturé.

Le microphone intégré capte un signal analogique, qui est converti en signal numérique que le Wio Terminal peut utiliser. Lors de la capture audio, les données doivent être capturées au bon moment ; par exemple, pour capturer de l’audio à 16 kHz, il faut capturer le signal exactement 16 000 fois par seconde, à intervalles réguliers entre chaque échantillon. Au lieu d’utiliser votre code pour cela, vous pouvez utiliser le contrôleur d’accès direct à la mémoire (DMAC). Il s’agit d’un circuit qui peut capter un signal provenant d’une source et l’écrire en mémoire sans interrompre l’exécution de votre code sur le processeur.

✅ Pour en savoir plus sur le DMA, consultez la page [de Wikipédia consacrée à l’accès direct à la mémoire](https://wikipedia.org/wiki/Direct_memory_access).

![L’audio provenant du microphone passe par un ADC, puis par le DMAC. Celui-ci écrit les données dans un tampon. Lorsque ce tampon est plein, son contenu est traité et le DMAC écrit dans un deuxième tampon](../../../../../translated_images/fr/dmac-adc-buffers.4509aee49145c90b.webp)

Le DMAC peut capturer l’audio provenant de l’ADC à intervalles fixes, par exemple 16 000 fois par seconde pour un son à 16 kHz. Il peut écrire les données capturées dans un tampon mémoire préalloué et, lorsque celui-ci est plein, le mettre à la disposition de votre code pour traitement. L’utilisation de cette mémoire peut retarder la capture audio, mais vous pouvez configurer plusieurs tampons. Le DMAC écrit dans le tampon 1, puis, lorsqu’il est plein, avertit votre code afin que celui-ci traite le tampon 1, tandis que le DMAC écrit dans le tampon 2. Lorsque le tampon 2 est plein, il vous avertit et recommence à écrire dans le tampon 1. Ainsi, tant que vous traitez chaque tampon en moins de temps qu’il n’en faut pour le remplir, vous ne perdrez aucune donnée.

Une fois chaque tampon rempli, il peut être écrit dans la mémoire flash. L’écriture dans la mémoire flash doit se faire à des adresses définies, en précisant où écrire et quelle quantité de données écrire, comme pour la mise à jour d’un tableau d’octets en mémoire. La mémoire flash fonctionne par blocs, ce qui signifie que les opérations d’effacement et d’écriture doivent respecter une taille fixe et être alignées sur celle-ci. Par exemple, si la taille de bloc est de 4 096 octets et que vous demandez un effacement à l’adresse 4 200, toutes les données de l’adresse 4 096 à l’adresse 8 192 peuvent être effacées. Cela signifie que, lorsque vous écrivez les données audio dans la mémoire flash, elles doivent être réparties en blocs de la taille appropriée.

### Tâche - configurer la mémoire flash

1. Créez un tout nouveau projet Wio Terminal avec PlatformIO. Nommez ce projet `smart-timer`. Ajoutez du code dans la `setup` fonction pour configurer le port série.

1. Ajoutez les dépendances de bibliothèque suivantes au `platformio.ini` fichier pour accéder à la mémoire flash :

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Ouvrez le `main.cpp` fichier et ajoutez la directive include suivante en haut du fichier pour la bibliothèque de mémoire flash :

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD signifie Serial Flash Universal Driver ; il s’agit d’une bibliothèque conçue pour fonctionner avec toutes les puces de mémoire flash

1. Dans la `setup` fonction, ajoutez le code suivant pour configurer la bibliothèque de stockage flash :

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Cette boucle se répète jusqu’à l’initialisation de la bibliothèque SFUD, puis active les lectures rapides. La mémoire flash intégrée est accessible par une interface série périphérique à accès séquencé (QSPI), un type de contrôleur SPI qui permet un accès continu au moyen d’une file d’attente, avec une utilisation minimale du processeur. Cela accélère la lecture et l’écriture dans la mémoire flash.

1. Créez un nouveau fichier dans le dossier `src` nommé `flash_writer.h`.

1. Ajoutez le code suivant en haut de ce fichier :

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Cela inclut certains fichiers d’en-tête nécessaires, notamment celui de la bibliothèque SFUD qui permet d’interagir avec la mémoire flash

1. Définissez une classe dans ce nouveau fichier d’en-tête et nommez-la `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. Dans la section `private` , ajoutez le code suivant :

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Cela définit certains champs pour le tampon qui servira à stocker les données avant leur écriture dans la mémoire flash. Il y a un tableau d’octets, `_sfudBuffer`, dans lequel écrire les données. Lorsqu’il est plein, les données sont écrites dans la mémoire flash. Le champ `_sfudBufferPos` stocke l’emplacement actuel où écrire dans ce tampon, et le champ `_sfudBufferWritePos` stocke l’emplacement dans la mémoire flash où écrire les données. `_flash` est un pointeur vers la mémoire flash dans laquelle écrire ; certains microcontrôleurs possèdent plusieurs puces de mémoire flash.

1. Ajoutez la méthode suivante à la section `public` pour initialiser cette classe :

    ```cpp
    void init()
    {
        _flash = sfud_get_device_table() + 0;
        _sfudBufferSize = _flash->chip.erase_gran;
        _sfudBuffer = new byte[_sfudBufferSize];
        _sfudBufferPos = 0;
        _sfudBufferWritePos = 0;
    }
    ```

    Cela configure la mémoire flash du Wio Terminal pour l’écriture et configure les tampons en fonction de la taille des blocs de la mémoire flash. Il s’agit d’une méthode `init` plutôt que d’un constructeur, car elle doit être appelée après la configuration de la mémoire flash dans la `setup` fonction.

1. Ajoutez le code suivant à la section `public` :

    ```cpp
    void writeSfudBuffer(byte b)
    {
        _sfudBuffer[_sfudBufferPos++] = b;
        if (_sfudBufferPos == _sfudBufferSize)
        {
            sfud_erase_write(_flash, _sfudBufferWritePos, _sfudBufferSize, _sfudBuffer);
            _sfudBufferWritePos += _sfudBufferSize;
            _sfudBufferPos = 0;
        }
    }

    void writeSfudBuffer(byte *b, size_t len)
    {
        for (size_t i = 0; i < len; ++i)
        {
            writeSfudBuffer(b[i]);
        }
    }

    void flushSfudBuffer()
    {
        if (_sfudBufferPos > 0)
        {
            sfud_erase_write(_flash, _sfudBufferWritePos, _sfudBufferSize, _sfudBuffer);
            _sfudBufferWritePos += _sfudBufferSize;
            _sfudBufferPos = 0;
        }
    }
    ```

    Ce code définit des méthodes pour écrire des octets dans le système de stockage flash. Il écrit dans un tampon en mémoire dont la taille correspond à celle des blocs de la mémoire flash. Lorsque ce tampon est plein, son contenu est écrit dans la mémoire flash, après effacement des éventuelles données déjà présentes à cet emplacement. Il existe également une méthode `flushSfudBuffer` pour écrire un tampon incomplet, car les données capturées ne seront pas nécessairement des multiples exacts de la taille des blocs ; la partie finale des données doit donc être écrite.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Tâche - configurer la capture audio

1. Créez un nouveau fichier dans le dossier `src` nommé `config.h`.

1. Ajoutez le code suivant en haut de ce fichier :

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Ce code définit des constantes pour la capture audio.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Créez un nouveau fichier dans le dossier `src` nommé `mic.h`.

1. Ajoutez le code suivant en haut de ce fichier :

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Cela inclut certains fichiers d’en-tête nécessaires, notamment les fichiers d’en-tête `config.h` et `FlashWriter` .

1. Ajoutez le code suivant pour définir une classe `Mic` capable de capturer le son du microphone :

    ```cpp
    class Mic
    {
    public:
        Mic()
        {
            _isRecording = false;
            _isRecordingReady = false;
        }
    
        void startRecording()
        {
            _isRecording = true;
            _isRecordingReady = false;
        }
    
        bool isRecording()
        {
            return _isRecording;
        }
    
        bool isRecordingReady()
        {
            return _isRecordingReady;
        }
    
    private:
        volatile bool _isRecording;
        volatile bool _isRecordingReady;
        FlashWriter _writer;
    };
    
    Mic mic;
    ```

    Cette classe ne contient actuellement que quelques champs permettant de savoir si l’enregistrement a commencé et si un enregistrement est prêt à être utilisé. Lorsque le DMAC est configuré, il écrit en continu dans des tampons mémoire ; le `_isRecording` indicateur détermine donc s’ils doivent être traités ou ignorés. L’indicateur `_isRecordingReady` est défini lorsque les 4 secondes d’audio requises ont été capturées. Le champ `_writer` sert à enregistrer les données audio dans la mémoire flash.

    A global variable is then declared for an instance of the `Mic` class.

1. Ajoutez le code suivant à la section `private` de la classe `Mic` :

    ```cpp
    typedef struct
    {
        uint16_t btctrl;
        uint16_t btcnt;
        uint32_t srcaddr;
        uint32_t dstaddr;
        uint32_t descaddr;
    } dmacdescriptor;

    // Globals - DMA and ADC
    volatile dmacdescriptor _wrb[DMAC_CH_NUM] __attribute__((aligned(16)));
    dmacdescriptor _descriptor_section[DMAC_CH_NUM] __attribute__((aligned(16)));
    dmacdescriptor _descriptor __attribute__((aligned(16)));

    void configureDmaAdc()
    {
        // Configure DMA to sample from ADC at a regular interval (triggered by timer/counter)
        DMAC->BASEADDR.reg = (uint32_t)_descriptor_section;                    // Specify the location of the descriptors
        DMAC->WRBADDR.reg = (uint32_t)_wrb;                                    // Specify the location of the write back descriptors
        DMAC->CTRL.reg = DMAC_CTRL_DMAENABLE | DMAC_CTRL_LVLEN(0xf);           // Enable the DMAC peripheral
        DMAC->Channel[1].CHCTRLA.reg = DMAC_CHCTRLA_TRIGSRC(TC5_DMAC_ID_OVF) | // Set DMAC to trigger on TC5 timer overflow
                                        DMAC_CHCTRLA_TRIGACT_BURST;             // DMAC burst transfer

        _descriptor.descaddr = (uint32_t)&_descriptor_section[1];                    // Set up a circular descriptor
        _descriptor.srcaddr = (uint32_t)&ADC1->RESULT.reg;                           // Take the result from the ADC0 RESULT register
        _descriptor.dstaddr = (uint32_t)_adc_buf_0 + sizeof(uint16_t) * ADC_BUF_LEN; // Place it in the adc_buf_0 array
        _descriptor.btcnt = ADC_BUF_LEN;                                             // Beat count
        _descriptor.btctrl = DMAC_BTCTRL_BEATSIZE_HWORD |                            // Beat size is HWORD (16-bits)
                                DMAC_BTCTRL_DSTINC |                                    // Increment the destination address
                                DMAC_BTCTRL_VALID |                                     // Descriptor is valid
                                DMAC_BTCTRL_BLOCKACT_SUSPEND;                           // Suspend DMAC channel 0 after block transfer
        memcpy(&_descriptor_section[0], &_descriptor, sizeof(_descriptor));          // Copy the descriptor to the descriptor section

        _descriptor.descaddr = (uint32_t)&_descriptor_section[0];                    // Set up a circular descriptor
        _descriptor.srcaddr = (uint32_t)&ADC1->RESULT.reg;                           // Take the result from the ADC0 RESULT register
        _descriptor.dstaddr = (uint32_t)_adc_buf_1 + sizeof(uint16_t) * ADC_BUF_LEN; // Place it in the adc_buf_1 array
        _descriptor.btcnt = ADC_BUF_LEN;                                             // Beat count
        _descriptor.btctrl = DMAC_BTCTRL_BEATSIZE_HWORD |                            // Beat size is HWORD (16-bits)
                                DMAC_BTCTRL_DSTINC |                                    // Increment the destination address
                                DMAC_BTCTRL_VALID |                                     // Descriptor is valid
                                DMAC_BTCTRL_BLOCKACT_SUSPEND;                           // Suspend DMAC channel 0 after block transfer
        memcpy(&_descriptor_section[1], &_descriptor, sizeof(_descriptor));          // Copy the descriptor to the descriptor section

        // Configure NVIC
        NVIC_SetPriority(DMAC_1_IRQn, 0); // Set the Nested Vector Interrupt Controller (NVIC) priority for DMAC1 to 0 (highest)
        NVIC_EnableIRQ(DMAC_1_IRQn);      // Connect DMAC1 to Nested Vector Interrupt Controller (NVIC)

        // Activate the suspend (SUSP) interrupt on DMAC channel 1
        DMAC->Channel[1].CHINTENSET.reg = DMAC_CHINTENSET_SUSP;

        // Configure ADC
        ADC1->INPUTCTRL.bit.MUXPOS = ADC_INPUTCTRL_MUXPOS_AIN12_Val; // Set the analog input to ADC0/AIN2 (PB08 - A4 on Metro M4)
        while (ADC1->SYNCBUSY.bit.INPUTCTRL)
            ;                              // Wait for synchronization
        ADC1->SAMPCTRL.bit.SAMPLEN = 0x00; // Set max Sampling Time Length to half divided ADC clock pulse (2.66us)
        while (ADC1->SYNCBUSY.bit.SAMPCTRL)
            ;                                         // Wait for synchronization
        ADC1->CTRLA.reg = ADC_CTRLA_PRESCALER_DIV128; // Divide Clock ADC GCLK by 128 (48MHz/128 = 375kHz)
        ADC1->CTRLB.reg = ADC_CTRLB_RESSEL_12BIT |    // Set ADC resolution to 12 bits
                            ADC_CTRLB_FREERUN;          // Set ADC to free run mode
        while (ADC1->SYNCBUSY.bit.CTRLB)
            ;                       // Wait for synchronization
        ADC1->CTRLA.bit.ENABLE = 1; // Enable the ADC
        while (ADC1->SYNCBUSY.bit.ENABLE)
            ;                       // Wait for synchronization
        ADC1->SWTRIG.bit.START = 1; // Initiate a software trigger to start an ADC conversion
        while (ADC1->SYNCBUSY.bit.SWTRIG)
            ; // Wait for synchronization

        // Enable DMA channel 1
        DMAC->Channel[1].CHCTRLA.bit.ENABLE = 1;

        // Configure Timer/Counter 5
        GCLK->PCHCTRL[TC5_GCLK_ID].reg = GCLK_PCHCTRL_CHEN |     // Enable peripheral channel for TC5
                                            GCLK_PCHCTRL_GEN_GCLK1; // Connect generic clock 0 at 48MHz

        TC5->COUNT16.WAVE.reg = TC_WAVE_WAVEGEN_MFRQ; // Set TC5 to Match Frequency (MFRQ) mode
        TC5->COUNT16.CC[0].reg = 3000 - 1;            // Set the trigger to 16 kHz: (4Mhz / 16000) - 1
        while (TC5->COUNT16.SYNCBUSY.bit.CC0)
            ; // Wait for synchronization

        // Start Timer/Counter 5
        TC5->COUNT16.CTRLA.bit.ENABLE = 1; // Enable the TC5 timer
        while (TC5->COUNT16.SYNCBUSY.bit.ENABLE)
            ; // Wait for synchronization
    }

    uint16_t _adc_buf_0[ADC_BUF_LEN];
    uint16_t _adc_buf_1[ADC_BUF_LEN];
    ```

    Ce code définit une méthode `configureDmaAdc` qui configure le DMAC, le connecte à l’ADC et le règle pour qu’il remplisse deux tampons différents en alternance, `_adc_buf_0` et `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Ajoutez le code suivant en dessous :

    ```cpp
    // WAV files have a header. This struct defines that header
    struct wavFileHeader
    {
        char riff[4];         /* "RIFF"                                  */
        long flength;         /* file length in bytes                    */
        char wave[4];         /* "WAVE"                                  */
        char fmt[4];          /* "fmt "                                  */
        long chunk_size;      /* size of FMT chunk in bytes (usually 16) */
        short format_tag;     /* 1=PCM, 257=Mu-Law, 258=A-Law, 259=ADPCM */
        short num_chans;      /* 1=mono, 2=stereo                        */
        long srate;           /* Sampling rate in samples per second     */
        long bytes_per_sec;   /* bytes per second = srate*bytes_per_samp */
        short bytes_per_samp; /* 2=16-bit mono, 4=16-bit stereo          */
        short bits_per_samp;  /* Number of bits per sample               */
        char data[4];         /* "data"                                  */
        long dlength;         /* data length in bytes (filelength - 44)  */
    };

    void initBufferHeader()
    {
        wavFileHeader wavh;

        strncpy(wavh.riff, "RIFF", 4);
        strncpy(wavh.wave, "WAVE", 4);
        strncpy(wavh.fmt, "fmt ", 4);
        strncpy(wavh.data, "data", 4);

        wavh.chunk_size = 16;
        wavh.format_tag = 1; // PCM
        wavh.num_chans = 1;  // mono
        wavh.srate = RATE;
        wavh.bytes_per_sec = (RATE * 1 * 16 * 1) / 8;
        wavh.bytes_per_samp = 2;
        wavh.bits_per_samp = 16;
        wavh.dlength = RATE * 2 * 1 * 16 / 2;
        wavh.flength = wavh.dlength + 44;

        _writer.writeSfudBuffer((byte *)&wavh, 44);
    }
    ```

    Ce code définit l’en-tête WAV sous la forme d’une structure occupant 44 octets en mémoire. Il y inscrit des informations sur la fréquence, la taille et le nombre de canaux du fichier audio. Cet en-tête est ensuite écrit dans la mémoire flash

1. Sous ce code, ajoutez ce qui suit pour déclarer une méthode à appeler lorsque les tampons audio sont prêts à être traités :

    ```cpp
    void audioCallback(uint16_t *buf, uint32_t buf_len)
    {
        static uint32_t idx = 44;

        if (_isRecording)
        {
            for (uint32_t i = 0; i < buf_len; i++)
            {
                int16_t audio_value = ((int16_t)buf[i] - 2048) * 16;

                _writer.writeSfudBuffer(audio_value & 0xFF);
                _writer.writeSfudBuffer((audio_value >> 8) & 0xFF);
            }

            idx += buf_len;
                
            if (idx >= BUFFER_SIZE)
            {
                _writer.flushSfudBuffer();
                idx = 44;
                _isRecording = false;
                _isRecordingReady = true;
            }
        }
    }
    ```

    Les tampons audio sont des tableaux d’entiers de 16 bits contenant l’audio provenant de l’ADC. L’ADC renvoie des valeurs non signées de 12 bits (0-1023), qui doivent donc être converties en valeurs signées de 16 bits, puis en deux octets à stocker sous forme de données binaires brutes.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. Dans la section `public` de la classe `Mic` , ajoutez le code suivant :

    ```cpp
    void dmaHandler()
    {
        static uint8_t count = 0;

        if (DMAC->Channel[1].CHINTFLAG.bit.SUSP)
        {
            DMAC->Channel[1].CHCTRLB.reg = DMAC_CHCTRLB_CMD_RESUME;
            DMAC->Channel[1].CHINTFLAG.bit.SUSP = 1;

            if (count)
            {
                audioCallback(_adc_buf_0, ADC_BUF_LEN);
            }
            else
            {
                audioCallback(_adc_buf_1, ADC_BUF_LEN);
            }

            count = (count + 1) % 2;
        }
    }
    ```

    Le DMAC appelle ce code pour indiquer à votre code de traiter les tampons. Il vérifie qu’il y a des données à traiter et appelle la méthode `audioCallback` avec le tampon correspondant.

1. À l’extérieur de la classe, après la déclaration `Mic mic;` , ajoutez le code suivant :

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    La fonction `DMAC_1_Handler` sera appelée par le DMAC lorsque les tampons seront prêts à être traités. Cette fonction est recherchée par son nom ; il suffit donc qu’elle existe pour être appelée.

1. Ajoutez les deux méthodes suivantes à la section `public` de la classe `Mic` :

    ```cpp
    void init()
    {
        analogReference(AR_INTERNAL2V23);

        _writer.init();

        initBufferHeader();
        configureDmaAdc();
    }

    void reset()
    {
        _isRecordingReady = false;
        _isRecording = false;

        _writer.reset();

        initBufferHeader();
    }
    ```

    La méthode `init` contient le code qui initialise la classe `Mic` . Cette méthode règle la tension appropriée pour la broche Mic, configure l’écriture dans la mémoire flash, écrit l’en-tête du fichier WAV et configure le DMAC. La méthode `reset` réinitialise la mémoire flash et réécrit l’en-tête une fois que l’audio a été capturé et utilisé.

### Tâche - capturer de l’audio

1. Dans le fichier `main.cpp` , ajoutez une directive include pour le fichier d’en-tête `mic.h` :

    ```cpp
    #include "mic.h"
    ```

1. Dans la fonction `setup` , initialisez le bouton C. La capture audio démarrera lorsque ce bouton sera pressé et se poursuivra pendant 4 secondes :

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. En dessous, initialisez le microphone, puis affichez dans la console que l’audio est prêt à être capturé :

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Au-dessus de la fonction `loop` , définissez une fonction pour traiter l’audio capturé. Pour l’instant, elle ne fait rien, mais plus loin dans cette leçon, elle enverra la parole afin qu’elle soit convertie en texte :

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Ajoutez le code suivant à la fonction `loop` :

    ```cpp
    void loop()
    {
        if (digitalRead(WIO_KEY_C) == LOW && !mic.isRecording())
        {
            Serial.println("Starting recording...");
            mic.startRecording();
        }
    
        if (!mic.isRecording() && mic.isRecordingReady())
        {
            Serial.println("Finished recording");
    
            processAudio();
    
            mic.reset();
        }
    }
    ```

    Ce code vérifie le bouton C. S’il est enfoncé et que l’enregistrement n’a pas commencé, le champ `_isRecording` de la classe `Mic` est défini sur true. Cela amène la méthode `audioCallback` de la classe `Mic` à stocker l’audio jusqu’à ce que 4 secondes aient été capturées. Une fois les 4 secondes d’audio capturées, le champ `_isRecording` est défini sur false et le champ `_isRecordingReady` est défini sur true. Cette valeur est ensuite vérifiée dans la fonction `loop` et, lorsqu’elle est true, la fonction `processAudio` est appelée, puis la classe du microphone est réinitialisée.

1. Compilez ce code, téléversez-le sur votre Wio Terminal et testez-le avec le moniteur série. Appuyez sur le bouton C (celui situé à gauche, le plus proche de l’interrupteur d’alimentation), puis parlez. Quatre secondes d’audio seront capturées.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Vous trouverez ce code dans le [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) dossier.

😀 Votre programme d’enregistrement audio a été une réussite!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->