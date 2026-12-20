# ഓഡിയോ ക്യാപ്ചർ ചെയ്യുക - Wio Terminal

പാഠത്തിന്റെ ഈ ഭാഗത്ത്, നിങ്ങളുടെ Wio Terminal-ൽ ഓഡിയോ ക്യാപ്ചർ ചെയ്യുന്നതിനുള്ള കോഡ് എഴുതും. Wio Terminal-ന്റെ മുകളിലുള്ള ബട്ടണുകളിലൊന്ന് ഉപയോഗിച്ചായിരിക്കും ഓഡിയോ ക്യാപ്ചർ നിയന്ത്രിക്കുക.

## ഓഡിയോ ക്യാപ്ചർ ചെയ്യാൻ ഉപകരണം പ്രോഗ്രാം ചെയ്യുക

C++ കോഡ് ഉപയോഗിച്ച് മൈക്രോഫോണിൽ നിന്ന് ഓഡിയോ ക്യാപ്ചർ ചെയ്യാം. Wio Terminal-ൽ 192KB RAM മാത്രമേയുള്ളൂ; ഏതാനും സെക്കൻഡിലധികം ഓഡിയോ ക്യാപ്ചർ ചെയ്യാൻ അത് മതിയാകില്ല. അതിൽ 4MB ഫ്ലാഷ് മെമ്മറിയുമുണ്ട്. അതിനാൽ ക്യാപ്ചർ ചെയ്ത ഓഡിയോ ഫ്ലാഷ് മെമ്മറിയിൽ സൂക്ഷിച്ചുകൊണ്ട് ഇത് ഉപയോഗിക്കാം.

ബിൽറ്റ്-ഇൻ മൈക്രോഫോൺ ഒരു അനലോഗ് സിഗ്നൽ ക്യാപ്ചർ ചെയ്യുന്നു; അത് Wio Terminal-ന് ഉപയോഗിക്കാനാകുന്ന ഡിജിറ്റൽ സിഗ്നലായി പരിവർത്തനം ചെയ്യപ്പെടുന്നു. ഓഡിയോ ക്യാപ്ചർ ചെയ്യുമ്പോൾ, അത് ശരിയായ സമയക്രമത്തിൽ ക്യാപ്ചർ ചെയ്യണം — ഉദാഹരണത്തിന്, 16KHz-ൽ ഓഡിയോ ക്യാപ്ചർ ചെയ്യാൻ, ഓരോ സാമ്പിളിനുമിടയിൽ തുല്യ ഇടവേളകളോടെ, സെക്കൻഡിൽ കൃത്യമായി 16,000 തവണ ഓഡിയോ ക്യാപ്ചർ ചെയ്യണം. ഇത് ചെയ്യാൻ നിങ്ങളുടെ കോഡ് ഉപയോഗിക്കുന്നതിനുപകരം, നേരിട്ടുള്ള മെമ്മറി ആക്സസ് കൺട്രോളർ ഉപയോഗിക്കാം (DMAC). പ്രോസസറിൽ പ്രവർത്തിക്കുന്ന നിങ്ങളുടെ കോഡിനെ തടസ്സപ്പെടുത്താതെ, ഏതെങ്കിലും ഇടത്തിൽ നിന്ന് സിഗ്നൽ ക്യാപ്ചർ ചെയ്ത് മെമ്മറിയിലേക്ക് എഴുതാൻ കഴിയുന്ന സർക്യൂട്ടറിയാണിത്.

✅ DMA-യെക്കുറിച്ച് കൂടുതൽ വായിക്കുക: [വിക്കിപീഡിയയിലെ നേരിട്ടുള്ള മെമ്മറി ആക്സസ് പേജ്](https://wikipedia.org/wiki/Direct_memory_access).

![മൈക്കിൽ നിന്നുള്ള ഓഡിയോ ഒരു ADC-യിലേക്കും തുടർന്ന് DMAC-യിലേക്കും പോകുന്നു. ഇത് ഒരു ബഫറിലേക്ക് എഴുതുന്നു. ഈ ബഫർ നിറയുമ്പോൾ, അത് പ്രോസസ്സ് ചെയ്യുകയും DMAC രണ്ടാമത്തെ ബഫറിലേക്ക് എഴുതുകയും ചെയ്യുന്നു](../../../../../translated_images/ml/dmac-adc-buffers.4509aee49145c90b.webp)

16KHz ഓഡിയോയ്ക്ക് സെക്കൻഡിൽ 16,000 തവണ എന്നിങ്ങനെ, നിശ്ചിത ഇടവേളകളിൽ ADC-യിൽ നിന്ന് DMAC-ന് ഓഡിയോ ക്യാപ്ചർ ചെയ്യാൻ കഴിയും. ക്യാപ്ചർ ചെയ്ത ഈ ഡാറ്റ മുൻകൂട്ടി അനുവദിച്ച മെമ്മറി ബഫറിലേക്ക് എഴുതാനും, അത് നിറയുമ്പോൾ പ്രോസസ്സ് ചെയ്യുന്നതിനായി നിങ്ങളുടെ കോഡിന് ലഭ്യമാക്കാനും കഴിയും. ഈ മെമ്മറി ഉപയോഗിക്കുന്നത് ഓഡിയോ ക്യാപ്ചർ ചെയ്യുന്നതിൽ കാലതാമസം വരുത്തിയേക്കാം, എന്നാൽ നിങ്ങൾക്ക് ഒന്നിലധികം ബഫറുകൾ സജ്ജീകരിക്കാം. DMAC ബഫർ 1-ലേക്ക് എഴുതുന്നു; അത് നിറയുമ്പോൾ, DMAC ബഫർ 2-ലേക്ക് എഴുതിക്കൊണ്ടിരിക്കെ, ബഫർ 1 പ്രോസസ്സ് ചെയ്യാൻ നിങ്ങളുടെ കോഡിനെ അറിയിക്കുന്നു. ബഫർ 2 നിറയുമ്പോൾ, അത് നിങ്ങളുടെ കോഡിനെ അറിയിക്കുകയും വീണ്ടും ബഫർ 1-ലേക്ക് എഴുതുകയും ചെയ്യുന്നു. അതിനാൽ, ഒരു ബഫർ നിറയാൻ എടുക്കുന്ന സമയത്തേക്കാൾ കുറഞ്ഞ സമയത്തിനുള്ളിൽ ഓരോ ബഫറും പ്രോസസ്സ് ചെയ്യുന്നിടത്തോളം, നിങ്ങൾക്ക് ഡാറ്റ നഷ്ടമാകില്ല.

ഓരോ ബഫറും ക്യാപ്ചർ ചെയ്തുകഴിഞ്ഞാൽ, അത് ഫ്ലാഷ് മെമ്മറിയിലേക്ക് എഴുതാം. ഫ്ലാഷ് മെമ്മറിയിലേക്ക് എഴുതാൻ നിർവചിച്ച വിലാസങ്ങൾ ഉപയോഗിക്കണം; എവിടെ എഴുതണം, എത്ര എഴുതണം എന്നിവ വ്യക്തമാക്കണം. മെമ്മറിയിലെ ബൈറ്റുകളുടെ അറേ അപ്ഡേറ്റ് ചെയ്യുന്നതിന് സമാനമാണിത്. ഫ്ലാഷ് മെമ്മറിയിൽ ഗ്രാനുലാരിറ്റി ഉണ്ട്; അതായത്, മായ്ക്കലും എഴുത്തും നിശ്ചിത വലുപ്പത്തിലുള്ളതായിരിക്കണം എന്നതുമാത്രമല്ല, ആ വലുപ്പത്തിന് അനുസൃതമായി വിന്യസിച്ചിരിക്കണമെന്നും അതിന്റെ പ്രവർത്തനങ്ങൾ ആശ്രയിക്കുന്നു. ഉദാഹരണത്തിന്, ഗ്രാനുലാരിറ്റി 4096 ബൈറ്റുകളാണെന്നും നിങ്ങൾ 4200 വിലാസത്തിൽ നിന്ന് മായ്ക്കാൻ ആവശ്യപ്പെടുന്നെന്നും കരുതുക. അപ്പോൾ 4096 മുതൽ 8192 വരെയുള്ള എല്ലാ ഡാറ്റയും മായ്ക്കപ്പെട്ടേക്കാം. അതിനാൽ, ഓഡിയോ ഡാറ്റ ഫ്ലാഷ് മെമ്മറിയിലേക്ക് എഴുതുമ്പോൾ, അത് ശരിയായ വലുപ്പത്തിലുള്ള ഭാഗങ്ങളായി എഴുതണം.

### ടാസ്ക് - ഫ്ലാഷ് മെമ്മറി ക്രമീകരിക്കുക

1. PlatformIO ഉപയോഗിച്ച് ഒരു പുതിയ Wio Terminal പ്രോജക്റ്റ് സൃഷ്ടിക്കുക. ഈ പ്രോജക്റ്റിന് ഈ പേര് നൽകുക `smart-timer`ഇതിൽ കോഡ് ചേർക്കുക `setup` സീരിയൽ പോർട്ട് ക്രമീകരിക്കുന്നതിനുള്ള ഫംഗ്ഷൻ.

1. ഇനിപ്പറയുന്ന ലൈബ്രറി ഡിപൻഡൻസികൾ ചേർക്കുക `platformio.ini` ഫ്ലാഷ് മെമ്മറിയിലേക്ക് പ്രവേശനം നൽകുന്നതിനുള്ള ഫയൽ:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. തുറക്കുക `main.cpp` ഫ്ലാഷ് മെമ്മറി ലൈബ്രറിക്കായുള്ള ഇനിപ്പറയുന്ന include directive ഫയലിന്റെ മുകളിൽ ചേർക്കുക:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD എന്നത് Serial Flash Universal Driver എന്നതിന്റെ ചുരുക്കപ്പേരാണ്. എല്ലാ ഫ്ലാഷ് മെമ്മറി ചിപ്പുകളിലും പ്രവർത്തിക്കാൻ രൂപകൽപ്പന ചെയ്ത ലൈബ്രറിയാണിത്

1. ഇതിൽ `setup` ഫ്ലാഷ് സ്റ്റോറേജ് ലൈബ്രറി സജ്ജീകരിക്കാൻ ഇനിപ്പറയുന്ന കോഡ് ചേർക്കുക:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    SFUD ലൈബ്രറി ആരംഭിക്കുന്നതുവരെ ഇത് ലൂപ്പ് ചെയ്യുകയും തുടർന്ന് ഫാസ്റ്റ് റീഡുകൾ ഓണാക്കുകയും ചെയ്യുന്നു. ബിൽറ്റ്-ഇൻ ഫ്ലാഷ് മെമ്മറിയിലേക്ക് Queued Serial Peripheral Interface ഉപയോഗിച്ച് പ്രവേശിക്കാം (QSPI); കുറഞ്ഞ പ്രോസസർ ഉപയോഗത്തോടെ ഒരു ക്യൂ വഴി തുടർച്ചയായ പ്രവേശനം അനുവദിക്കുന്ന SPI കൺട്രോളറിന്റെ ഒരിനമാണിത്. ഇത് ഫ്ലാഷ് മെമ്മറിയിൽ നിന്ന് വായിക്കുന്നതും അതിലേക്ക് എഴുതുന്നതും വേഗത്തിലാക്കുന്നു.

1. ഇതിൽ ഒരു പുതിയ ഫയൽ സൃഷ്ടിക്കുക `src` എന്ന പേരിൽ ഫോൾഡർ `flash_writer.h`.

1. ഈ ഫയലിന്റെ മുകളിൽ ഇനിപ്പറയുന്നവ ചേർക്കുക:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    ഫ്ലാഷ് മെമ്മറിയുമായി ഇടപഴകാൻ SFUD ലൈബ്രറിയുടെ ഹെഡർ ഫയൽ ഉൾപ്പെടെ ആവശ്യമായ ചില ഹെഡർ ഫയലുകൾ ഇതിൽ ഉൾപ്പെടുത്തുന്നു

1. ഈ പുതിയ ഹെഡർ ഫയലിൽ ഒരു ക്ലാസ് നിർവചിക്കുക; അതിന്റെ പേര് `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. ഇതിൽ `private` ഇനിപ്പറയുന്ന കോഡ് ചേർക്കുക:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    ഫ്ലാഷ് മെമ്മറിയിലേക്ക് എഴുതുന്നതിന് മുമ്പ് ഡാറ്റ സൂക്ഷിക്കാൻ ഉപയോഗിക്കുന്ന ബഫറിനായുള്ള ചില ഫീൽഡുകൾ ഇതിൽ നിർവചിക്കുന്നു. ഒരു ബൈറ്റ് അറേ ഉണ്ട്, `_sfudBuffer`, അതിലേക്ക് ഡാറ്റ എഴുതുന്നു. ഇത് നിറയുമ്പോൾ, ഡാറ്റ ഫ്ലാഷ് മെമ്മറിയിലേക്ക് എഴുതപ്പെടുന്നു. ഈ `_sfudBufferPos` ഫീൽഡ് ബഫറിൽ എഴുതാനുള്ള നിലവിലെ സ്ഥാനം സൂക്ഷിക്കുന്നു; `_sfudBufferWritePos` ഫ്ലാഷ് മെമ്മറിയിൽ എഴുതേണ്ട സ്ഥാനം സൂക്ഷിക്കുന്നു. `_flash` എഴുതേണ്ട ഫ്ലാഷ് മെമ്മറിയിലേക്കുള്ള ഒരു പോയിന്ററാണ് — ചില മൈക്രോകൺട്രോളറുകളിൽ ഒന്നിലധികം ഫ്ലാഷ് മെമ്മറി ചിപ്പുകൾ ഉണ്ടാകും.

1. താഴെപ്പറയുന്ന മെത്തഡ് ചേർക്കുക `public` ഈ ക്ലാസ് ആരംഭിക്കുന്നതിനുള്ള വിഭാഗം:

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

    Wio Terminal-ൽ എഴുതേണ്ട ഫ്ലാഷ് മെമ്മറി ഇത് ക്രമീകരിക്കുകയും ഫ്ലാഷ് മെമ്മറിയുടെ ഗ്രെയിൻ വലുപ്പത്തെ അടിസ്ഥാനമാക്കി ബഫറുകൾ സജ്ജീകരിക്കുകയും ചെയ്യുന്നു. ഇത് ഒരു `init` മെത്തഡിലാണ്, കൺസ്ട്രക്ടറിലല്ല; കാരണം ഫ്ലാഷ് മെമ്മറി സജ്ജീകരിച്ച ശേഷം മാത്രമേ ഇത് വിളിക്കാവൂ `setup` ഫംഗ്ഷൻ.

1. ഇനിപ്പറയുന്ന കോഡ് ചേർക്കുക `public` വിഭാഗം:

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

    ഫ്ലാഷ് സ്റ്റോറേജ് സിസ്റ്റത്തിലേക്ക് ബൈറ്റുകൾ എഴുതാനുള്ള മെത്തഡുകൾ ഈ കോഡ് നിർവചിക്കുന്നു. ഫ്ലാഷ് മെമ്മറിക്ക് അനുയോജ്യമായ വലുപ്പമുള്ള ഇൻ-മെമ്മറി ബഫറിലേക്ക് എഴുതുകയും, അത് നിറയുമ്പോൾ ആ സ്ഥാനത്തെ നിലവിലുള്ള ഡാറ്റ മായ്ച്ച് ഫ്ലാഷ് മെമ്മറിയിലേക്ക് എഴുതുകയും ചെയ്താണ് ഇത് പ്രവർത്തിക്കുന്നത്. ഇതോടൊപ്പം ഒരു `flushSfudBuffer` പൂർണ്ണമല്ലാത്ത ബഫർ എഴുതാനുള്ളതുമുണ്ട്; ക്യാപ്ചർ ചെയ്യുന്ന ഡാറ്റ ഗ്രെയിൻ വലുപ്പത്തിന്റെ കൃത്യമായ ഗുണിതങ്ങളായിരിക്കില്ല, അതിനാൽ ഡാറ്റയുടെ അവസാന ഭാഗവും എഴുതേണ്ടതുണ്ട്.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### ടാസ്ക് - ഓഡിയോ ക്യാപ്ചർ സജ്ജമാക്കുക

1. ഇതിൽ ഒരു പുതിയ ഫയൽ സൃഷ്ടിക്കുക `src` എന്ന പേരിൽ ഫോൾഡർ `config.h`.

1. ഈ ഫയലിന്റെ മുകളിൽ ഇനിപ്പറയുന്നവ ചേർക്കുക:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    ഓഡിയോ ക്യാപ്ചറിനായുള്ള ചില കോൺസ്റ്റന്റുകൾ ഈ കോഡ് സജ്ജീകരിക്കുന്നു.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. ഇതിൽ ഒരു പുതിയ ഫയൽ സൃഷ്ടിക്കുക `src` എന്ന പേരിൽ ഫോൾഡർ `mic.h`.

1. ഈ ഫയലിന്റെ മുകളിൽ ഇനിപ്പറയുന്നവ ചേർക്കുക:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    ആവശ്യമായ ചില ഹെഡർ ഫയലുകൾ ഇതിൽ ഉൾപ്പെടുന്നു; അവയിൽ `config.h` യും `FlashWriter` ഹെഡർ ഫയലുകളും ഉൾപ്പെടുന്നു.

1. ഒരു നിർവചിക്കാൻ ഇനിപ്പറയുന്നവ ചേർക്കുക `Mic` മൈക്രോഫോണിൽ നിന്ന് ക്യാപ്ചർ ചെയ്യാൻ കഴിയുന്ന ക്ലാസ്:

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

    റെക്കോർഡിംഗ് ആരംഭിച്ചിട്ടുണ്ടോ എന്നും റെക്കോർഡിംഗ് ഉപയോഗിക്കാൻ തയ്യാറാണോ എന്നും രേഖപ്പെടുത്തുന്ന രണ്ട് ഫീൽഡുകൾ മാത്രമാണ് ഇപ്പോൾ ഈ ക്ലാസിലുള്ളത്. DMAC സജ്ജീകരിച്ചാൽ, അത് മെമ്മറി ബഫറുകളിലേക്ക് തുടർച്ചയായി എഴുതുന്നു. അതിനാൽ `_isRecording` ഫ്ലാഗ് അവ പ്രോസസ്സ് ചെയ്യണോ അവഗണിക്കണോ എന്ന് നിർണ്ണയിക്കുന്നു. ആവശ്യമായ 4 സെക്കൻഡ് ഓഡിയോ ക്യാപ്ചർ ചെയ്യുമ്പോൾ `_isRecordingReady` ഫ്ലാഗ് സജ്ജീകരിക്കും. `_writer` ഫീൽഡ് ഓഡിയോ ഡാറ്റ ഫ്ലാഷ് മെമ്മറിയിലേക്ക് സംരക്ഷിക്കാൻ ഉപയോഗിക്കുന്നു.

    A global variable is then declared for an instance of the `Mic` class.

1. ഇനിപ്പറയുന്ന കോഡ് ചേർക്കുക `private` വിഭാഗത്തിലേക്ക് `Mic` ക്ലാസ്:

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

    ഈ കോഡ് ഒരു `configureDmaAdc` DMAC ക്രമീകരിക്കുന്ന മെത്തഡ് നിർവചിക്കുന്നു. ഇത് ADC-യുമായി ബന്ധിപ്പിക്കുകയും മാറിമാറി ഉപയോഗിക്കുന്ന രണ്ട് വ്യത്യസ്ത ബഫറുകൾ നിറയ്ക്കുന്ന രീതിയിൽ സജ്ജീകരിക്കുകയും ചെയ്യുന്നു; അവ `_adc_buf_0` യും `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. ഇതിന് താഴെ, ഇനിപ്പറയുന്ന കോഡ് ചേർക്കുക:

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

    44 ബൈറ്റ് മെമ്മറി ഉപയോഗിക്കുന്ന ഒരു struct ആയി WAV ഹെഡർ ഈ കോഡ് നിർവചിക്കുന്നു. ഓഡിയോ ഫയലിന്റെ നിരക്ക്, വലുപ്പം, ചാനലുകളുടെ എണ്ണം എന്നിവയുടെ വിശദാംശങ്ങൾ ഇതിൽ രേഖപ്പെടുത്തുന്നു. തുടർന്ന് ഈ ഹെഡർ ഫ്ലാഷ് മെമ്മറിയിലേക്ക് എഴുതുന്നു

1. ഈ കോഡിന് താഴെ, ഓഡിയോ ബഫറുകൾ പ്രോസസ്സ് ചെയ്യാൻ തയ്യാറാകുമ്പോൾ വിളിക്കേണ്ട ഒരു മെത്തഡ് പ്രഖ്യാപിക്കാൻ ഇനിപ്പറയുന്നവ ചേർക്കുക:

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

    ഓഡിയോ ബഫറുകൾ ADC-യിൽ നിന്നുള്ള ഓഡിയോ ഉൾക്കൊള്ളുന്ന 16-ബിറ്റ് പൂർണ്ണസംഖ്യകളുടെ അറേകളാണ്. ADC 12-ബിറ്റ് സൈൻ ചെയ്യാത്ത മൂല്യങ്ങളാണ് നൽകുന്നത് (0-1023); അതിനാൽ ഇവയെ 16-ബിറ്റ് സൈൻ ചെയ്ത മൂല്യങ്ങളാക്കി മാറ്റുകയും, തുടർന്ന് റോ ബൈനറി ഡാറ്റയായി സൂക്ഷിക്കാൻ 2 ബൈറ്റുകളാക്കി മാറ്റുകയും വേണം.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. ഇതിലെ `public` വിഭാഗത്തിൽ `Mic` ക്ലാസ്, ഇനിപ്പറയുന്ന കോഡ് ചേർക്കുക:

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

    ബഫറുകൾ പ്രോസസ്സ് ചെയ്യാൻ നിങ്ങളുടെ കോഡിനെ അറിയിക്കുന്നതിനായി DMAC ഈ കോഡ് വിളിക്കും. പ്രോസസ്സ് ചെയ്യാൻ ഡാറ്റയുണ്ടോ എന്ന് ഇത് പരിശോധിക്കുകയും, ബന്ധപ്പെട്ട ബഫറുപയോഗിച്ച് `audioCallback` മെത്തഡ് വിളിക്കുകയും ചെയ്യുന്നു.

1. ക്ലാസിന് പുറത്ത്, `Mic mic;` ഡിക്ലറേഷനുശേഷം, ഇനിപ്പറയുന്ന കോഡ് ചേർക്കുക:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    ബഫറുകൾ പ്രോസസ്സ് ചെയ്യാൻ തയ്യാറാകുമ്പോൾ DMAC `DMAC_1_Handler` വിളിക്കും. പേര് ഉപയോഗിച്ചാണ് ഈ ഫംഗ്ഷൻ കണ്ടെത്തുന്നത്; അതിനാൽ വിളിക്കപ്പെടാൻ ഇത് നിലവിലുണ്ടായാൽ മതി.

1. ഇനിപ്പറയുന്ന രണ്ട് മെത്തഡുകൾ ചേർക്കുക `public` വിഭാഗത്തിലേക്ക് `Mic` ക്ലാസ്:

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

    ഈ `init` മെത്തഡിൽ, `Mic` ക്ലാസ് ആരംഭിക്കുന്നതിനുള്ള കോഡുണ്ട്. ഈ മെത്തഡ് Mic പിന്നിനായി ശരിയായ വോൾട്ടേജ് സജ്ജീകരിക്കുകയും, ഫ്ലാഷ് മെമ്മറി റൈറ്റർ സജ്ജമാക്കുകയും, WAV ഫയൽ ഹെഡർ എഴുതുകയും, DMAC ക്രമീകരിക്കുകയും ചെയ്യുന്നു. ഓഡിയോ ക്യാപ്ചർ ചെയ്ത് ഉപയോഗിച്ചുകഴിഞ്ഞാൽ, ഫ്ലാഷ് മെമ്മറി റീസെറ്റ് ചെയ്ത് ഹെഡർ വീണ്ടും എഴുതുകയാണ് `reset` മെത്തഡിന്റെ പ്രവർത്തനം.

### ടാസ്ക് - ഓഡിയോ ക്യാപ്ചർ ചെയ്യുക

1. ഇതിൽ `main.cpp` ഫയലിൽ, ഇതിനായുള്ള ഒരു include directive ചേർക്കുക `mic.h` ഹെഡർ ഫയൽ:

    ```cpp
    #include "mic.h"
    ```

1. ഇതിൽ `setup` ഫംഗ്ഷനിൽ, C ബട്ടൺ ആരംഭിക്കുക. ഈ ബട്ടൺ അമർത്തുമ്പോൾ ഓഡിയോ ക്യാപ്ചർ ആരംഭിക്കുകയും 4 സെക്കൻഡ് തുടരുകയും ചെയ്യും:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. ഇതിന് താഴെ, മൈക്രോഫോൺ ആരംഭിച്ച്, ഓഡിയോ ക്യാപ്ചർ ചെയ്യാൻ തയ്യാറാണെന്ന് കൺസോളിൽ പ്രിന്റ് ചെയ്യുക:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. ഇതിന് മുകളിൽ `loop` ഫംഗ്ഷൻ, ക്യാപ്ചർ ചെയ്ത ഓഡിയോ പ്രോസസ്സ് ചെയ്യാനുള്ള ഒരു ഫംഗ്ഷൻ നിർവചിക്കുക. ഇപ്പോൾ ഇത് ഒന്നും ചെയ്യുന്നില്ല, എന്നാൽ പാഠത്തിന്റെ തുടർന്നുള്ള ഭാഗത്ത് സംഭാഷണം ടെക്സ്റ്റാക്കി മാറ്റുന്നതിനായി അത് അയയ്ക്കും:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. ഇനിപ്പറയുന്നവ ചേർക്കുക `loop` ഫംഗ്ഷൻ:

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

    ഈ കോഡ് C ബട്ടൺ പരിശോധിക്കുന്നു. അത് അമർത്തിയിട്ടുണ്ടെന്നും റെക്കോർഡിംഗ് തുടങ്ങിയിട്ടില്ലെന്നും കണ്ടാൽ, `_isRecording` ഫീൽഡ് `Mic` ക്ലാസിൽ true ആയി സജ്ജീകരിക്കുന്നു. അങ്ങനെ ചെയ്യുമ്പോൾ `audioCallback` മെത്തഡ് `Mic` ക്ലാസിൽ ഓഡിയോ ക്യാപ്ചർ ചെയ്ത് 4 സെക്കൻഡ് നിറയുന്നതുവരെ സൂക്ഷിക്കും. 4 സെക്കൻഡ് ഓഡിയോ ക്യാപ്ചർ ചെയ്തുകഴിഞ്ഞാൽ, `_isRecording` ഫീൽഡ് false ആയും `_isRecordingReady` ഫീൽഡ് true ആയും സജ്ജീകരിക്കുന്നു. തുടർന്ന് ഇത് `loop` ഫംഗ്ഷനിൽ പരിശോധിക്കുന്നു; true ആണെങ്കിൽ `processAudio` ഫംഗ്ഷൻ വിളിക്കുകയും തുടർന്ന് മൈക്ക് ക്ലാസ് റീസെറ്റ് ചെയ്യുകയും ചെയ്യുന്നു.

1. ഈ കോഡ് ബിൽഡ് ചെയ്ത് നിങ്ങളുടെ Wio Terminal-ലേക്ക് അപ്‌ലോഡ് ചെയ്യുക. തുടർന്ന് സീരിയൽ മോണിറ്ററിലൂടെ ഇത് പരീക്ഷിക്കുക. C ബട്ടൺ അമർത്തുക (പവർ സ്വിച്ചിനോട് ഏറ്റവും അടുത്തുള്ള, ഇടതുവശത്തുള്ള ബട്ടൺ)എന്നിട്ട് സംസാരിക്കുക. 4 സെക്കൻഡ് ഓഡിയോ ക്യാപ്ചർ ചെയ്യപ്പെടും.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 ഈ കോഡ് നിങ്ങൾക്ക് കണ്ടെത്താനാകുന്നത് [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) ഫോൾഡറിലാണ്.

😀 നിങ്ങളുടെ ഓഡിയോ റെക്കോർഡിംഗ് പ്രോഗ്രാം വിജയകരമായിരുന്നു!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->