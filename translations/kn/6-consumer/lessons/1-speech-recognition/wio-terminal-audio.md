# ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯುವುದು - Wio Terminal

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, ನಿಮ್ಮ Wio Terminal ನಲ್ಲಿ ಆಡಿಯೊವನ್ನು ಸೆರೆಹಿಡಿಯಲು ನೀವು ಕೋಡ್ ಬರೆಯುತ್ತೀರಿ. Wio Terminal ಮೇಲ್ಭಾಗದಲ್ಲಿರುವ ಬಟನ್‌ಗಳಲ್ಲಿ ಒಂದರ ಮೂಲಕ ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯುವಿಕೆಯನ್ನು ನಿಯಂತ್ರಿಸಲಾಗುತ್ತದೆ.

## ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯಲು ಸಾಧನವನ್ನು ಪ್ರೋಗ್ರಾಂ ಮಾಡಿ

C++ ಕೋಡ್ ಬಳಸಿ ಮೈಕ್ರೊಫೋನ್‌ನಿಂದ ಆಡಿಯೊವನ್ನು ಸೆರೆಹಿಡಿಯಬಹುದು. Wio Terminal ನಲ್ಲಿ ಕೇವಲ 192KB RAM ಇದೆ; ಒಂದೆರಡು ಸೆಕೆಂಡುಗಳಿಗಿಂತ ಹೆಚ್ಚು ಆಡಿಯೊವನ್ನು ಸೆರೆಹಿಡಿಯಲು ಇದು ಸಾಕಾಗುವುದಿಲ್ಲ. ಇದರಲ್ಲಿ 4MB ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಯೂ ಇದೆ, ಆದ್ದರಿಂದ ಸೆರೆಹಿಡಿದ ಆಡಿಯೊವನ್ನು ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಗೆ ಉಳಿಸಿ, ಅದರ ಬದಲಿಗೆ ಇದನ್ನು ಬಳಸಬಹುದು.

ಅಂತರ್ನಿರ್ಮಿತ ಮೈಕ್ರೊಫೋನ್ ಅನಲಾಗ್ ಸಿಗ್ನಲ್ ಅನ್ನು ಸೆರೆಹಿಡಿಯುತ್ತದೆ; ಅದನ್ನು Wio Terminal ಬಳಸಬಹುದಾದ ಡಿಜಿಟಲ್ ಸಿಗ್ನಲ್ ಆಗಿ ಪರಿವರ್ತಿಸಲಾಗುತ್ತದೆ. ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯುವಾಗ, ಸರಿಯಾದ ಸಮಯದಲ್ಲಿ ಡೇಟಾವನ್ನು ಸೆರೆಹಿಡಿಯಬೇಕು — ಉದಾಹರಣೆಗೆ, 16KHz ನಲ್ಲಿ ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯಲು, ಪ್ರತಿ ಮಾದರಿಯ ನಡುವಿನ ಅಂತರ ಸಮಾನವಾಗಿರುವಂತೆ, ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ನಿಖರವಾಗಿ 16,000 ಬಾರಿ ಆಡಿಯೊವನ್ನು ಸೆರೆಹಿಡಿಯಬೇಕು. ಇದನ್ನು ಮಾಡಲು ನಿಮ್ಮ ಕೋಡ್ ಬಳಸುವ ಬದಲು, ನೇರ ಮೆಮೊರಿ ಪ್ರವೇಶ ನಿಯಂತ್ರಕವನ್ನು ಬಳಸಬಹುದು (DMAC). ಇದು ಪ್ರೊಸೆಸರ್‌ನಲ್ಲಿ ಚಾಲನೆಯಲ್ಲಿರುವ ನಿಮ್ಮ ಕೋಡ್‌ಗೆ ಅಡ್ಡಿಪಡಿಸದೆ, ಯಾವುದೋ ಮೂಲದಿಂದ ಸಿಗ್ನಲ್ ಅನ್ನು ಸೆರೆಹಿಡಿದು ಮೆಮೊರಿಗೆ ಬರೆಯಬಲ್ಲ ಸರ್ಕ್ಯೂಟ್ ಆಗಿದೆ.

✅ DMA ಕುರಿತು ಇನ್ನಷ್ಟು ಓದಿ: [ವಿಕಿಪೀಡಿಯಾದ ನೇರ ಮೆಮೊರಿ ಪ್ರವೇಶ ಪುಟ](https://wikipedia.org/wiki/Direct_memory_access).

![ಮೈಕ್‌ನಿಂದ ಬರುವ ಆಡಿಯೊ ಮೊದಲು ADC ಗೆ, ನಂತರ DMAC ಗೆ ಹೋಗುತ್ತದೆ. ಇದು ಒಂದು ಬಫರ್‌ಗೆ ಬರೆಯುತ್ತದೆ. ಈ ಬಫರ್ ತುಂಬಿದಾಗ, ಅದನ್ನು ಸಂಸ್ಕರಿಸಲಾಗುತ್ತದೆ ಮತ್ತು DMAC ಎರಡನೇ ಬಫರ್‌ಗೆ ಬರೆಯುತ್ತದೆ](../../../../../translated_images/kn/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC, 16KHz ಆಡಿಯೊಗಾಗಿ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ 16,000 ಬಾರಿ ಎಂಬಂತಹ ನಿಗದಿತ ಮಧ್ಯಂತರಗಳಲ್ಲಿ ADC ನಿಂದ ಆಡಿಯೊವನ್ನು ಸೆರೆಹಿಡಿಯಬಹುದು. ಸೆರೆಹಿಡಿದ ಡೇಟಾವನ್ನು ಪೂರ್ವಹಂಚಿಕೆ ಮಾಡಿದ ಮೆಮೊರಿ ಬಫರ್‌ಗೆ ಬರೆಯಬಹುದು; ಅದು ತುಂಬಿದಾಗ, ಸಂಸ್ಕರಿಸಲು ನಿಮ್ಮ ಕೋಡ್‌ಗೆ ಲಭ್ಯವಾಗುವಂತೆ ಮಾಡಬಹುದು. ಈ ಮೆಮೊರಿಯನ್ನು ಬಳಸುವುದರಿಂದ ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯುವಿಕೆ ವಿಳಂಬವಾಗಬಹುದು, ಆದರೆ ನೀವು ಹಲವಾರು ಬಫರ್‌ಗಳನ್ನು ಹೊಂದಿಸಬಹುದು. DMAC ಬಫರ್ 1 ಗೆ ಬರೆಯುತ್ತದೆ; ಅದು ತುಂಬಿದಾಗ, ಬಫರ್ 2 ಗೆ ಬರೆಯುತ್ತಲೇ ಇರುವಾಗ, ಬಫರ್ 1 ಅನ್ನು ಸಂಸ್ಕರಿಸುವಂತೆ ನಿಮ್ಮ ಕೋಡ್‌ಗೆ ತಿಳಿಸುತ್ತದೆ. ಬಫರ್ 2 ತುಂಬಿದಾಗ, ಅದು ನಿಮ್ಮ ಕೋಡ್‌ಗೆ ತಿಳಿಸಿ ಮತ್ತೆ ಬಫರ್ 1 ಗೆ ಬರೆಯಲು ಪ್ರಾರಂಭಿಸುತ್ತದೆ. ಹೀಗೆ, ಒಂದು ಬಫರ್ ತುಂಬಲು ಬೇಕಾಗುವ ಸಮಯಕ್ಕಿಂತ ಕಡಿಮೆ ಸಮಯದಲ್ಲಿ ನೀವು ಪ್ರತಿ ಬಫರ್ ಅನ್ನು ಸಂಸ್ಕರಿಸುವವರೆಗೆ, ಯಾವುದೇ ಡೇಟಾ ಕಳೆದುಹೋಗುವುದಿಲ್ಲ.

ಪ್ರತಿ ಬಫರ್ ಸೆರೆಹಿಡಿದ ನಂತರ, ಅದನ್ನು ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಗೆ ಬರೆಯಬಹುದು. ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಗೆ ಬರೆಯಲು, ಎಲ್ಲಿ ಬರೆಯಬೇಕು ಮತ್ತು ಎಷ್ಟು ದೊಡ್ಡದಾಗಿ ಬರೆಯಬೇಕು ಎಂಬುದನ್ನು ನಿರ್ದಿಷ್ಟಪಡಿಸುವ, ನಿರ್ದಿಷ್ಟ ವಿಳಾಸಗಳನ್ನು ಬಳಸಬೇಕು. ಇದು ಮೆಮೊರಿಯಲ್ಲಿನ ಬೈಟ್‌ಗಳ ಅರೇ ಅನ್ನು ನವೀಕರಿಸುವಂತೆಯೇ ಇರುತ್ತದೆ. ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಗೆ ನಿರ್ದಿಷ್ಟ ಗ್ರ್ಯಾನ್ಯುಲಾರಿಟಿ ಇರುತ್ತದೆ; ಅಂದರೆ ಅಳಿಸುವ ಮತ್ತು ಬರೆಯುವ ಕಾರ್ಯಾಚರಣೆಗಳು ನಿಗದಿತ ಗಾತ್ರದಲ್ಲಿರುವುದರ ಜೊತೆಗೆ ಆ ಗಾತ್ರಕ್ಕೆ ಹೊಂದಿಕೊಂಡಿರಬೇಕು. ಉದಾಹರಣೆಗೆ, ಗ್ರ್ಯಾನ್ಯುಲಾರಿಟಿ 4096 ಬೈಟ್‌ಗಳಾಗಿದ್ದರೆ ಮತ್ತು ನೀವು 4200 ವಿಳಾಸದಲ್ಲಿ ಅಳಿಸಲು ಕೋರಿದರೆ, ಅದು 4096 ರಿಂದ 8192 ವಿಳಾಸದವರೆಗಿನ ಎಲ್ಲಾ ಡೇಟಾವನ್ನು ಅಳಿಸಬಹುದು. ಆದ್ದರಿಂದ, ಆಡಿಯೊ ಡೇಟಾವನ್ನು ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಗೆ ಬರೆಯುವಾಗ, ಸರಿಯಾದ ಗಾತ್ರದ ತುಣುಕುಗಳಲ್ಲಿ ಬರೆಯಬೇಕು.

### ಕಾರ್ಯ - ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಯನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಿ

1. PlatformIO ಬಳಸಿ ಹೊಸ Wio Terminal ಪ್ರಾಜೆಕ್ಟ್ ರಚಿಸಿ. ಈ ಪ್ರಾಜೆಕ್ಟ್‌ಗೆ ಈ ಹೆಸರಿಡಿ `smart-timer`. ಇದರಲ್ಲಿ ಕೋಡ್ ಸೇರಿಸಿ `setup` ಸೀರಿಯಲ್ ಪೋರ್ಟ್ ಅನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡುವ ಕಾರ್ಯ.

1. ಕೆಳಗಿನ ಲೈಬ್ರರಿ ಅವಲಂಬನೆಗಳನ್ನು ಸೇರಿಸಿ `platformio.ini` ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಯನ್ನು ಪ್ರವೇಶಿಸಲು ಫೈಲ್:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. ಫೈಲ್ ತೆರೆಯಿರಿ `main.cpp` ಮತ್ತು ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿ ಲೈಬ್ರರಿಗಾಗಿ ಕೆಳಗಿನ include ನಿರ್ದೇಶನವನ್ನು ಫೈಲ್‌ನ ಆರಂಭಕ್ಕೆ ಸೇರಿಸಿ:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD ಎಂದರೆ Serial Flash Universal Driver. ಇದು ಎಲ್ಲಾ ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿ ಚಿಪ್‌ಗಳೊಂದಿಗೆ ಕೆಲಸ ಮಾಡಲು ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ಲೈಬ್ರರಿಯಾಗಿದೆ

1. ಇದರಲ್ಲಿ `setup` ಫ್ಲ್ಯಾಶ್ ಸಂಗ್ರಹ ಲೈಬ್ರರಿಯನ್ನು ಹೊಂದಿಸಲು ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    ಇದು SFUD ಲೈಬ್ರರಿ ಆರಂಭಗೊಳ್ಳುವವರೆಗೆ ಲೂಪ್ ಮಾಡುತ್ತದೆ, ನಂತರ ವೇಗದ ಓದುಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸುತ್ತದೆ. ಅಂತರ್ನಿರ್ಮಿತ ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಯನ್ನು Queued Serial Peripheral Interface ಬಳಸಿ ಪ್ರವೇಶಿಸಬಹುದು (QSPI), ಇದು ಕಡಿಮೆ ಪ್ರೊಸೆಸರ್ ಬಳಕೆಯೊಂದಿಗೆ ಸರದಿಯ ಮೂಲಕ ನಿರಂತರ ಪ್ರವೇಶವನ್ನು ಒದಗಿಸುವ SPI ನಿಯಂತ್ರಕದ ಒಂದು ವಿಧವಾಗಿದೆ. ಇದರಿಂದ ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಯಿಂದ ಓದುವುದು ಮತ್ತು ಅದಕ್ಕೆ ಬರೆಯುವುದು ವೇಗವಾಗುತ್ತದೆ.

1. ಇದರಲ್ಲಿ ಹೊಸ ಫೈಲ್ ರಚಿಸಿ `src` ಫೋಲ್ಡರ್‌ಗೆ ಈ ಹೆಸರಿಡಿ `flash_writer.h`.

1. ಈ ಫೈಲ್‌ನ ಆರಂಭಕ್ಕೆ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    ಇದು ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಯೊಂದಿಗೆ ಸಂವಹನ ನಡೆಸಲು SFUD ಲೈಬ್ರರಿಯ ಹೆಡರ್ ಫೈಲ್ ಸೇರಿದಂತೆ, ಅಗತ್ಯವಿರುವ ಕೆಲವು ಹೆಡರ್ ಫೈಲ್‌ಗಳನ್ನು ಸೇರಿಸುತ್ತದೆ

1. ಈ ಹೊಸ ಹೆಡರ್ ಫೈಲ್‌ನಲ್ಲಿ ಈ ಹೆಸರಿನ ಕ್ಲಾಸ್ ಅನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಿ `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. ಇದರ `private` ವಿಭಾಗಕ್ಕೆ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಗೆ ಬರೆಯುವ ಮೊದಲು ಡೇಟಾವನ್ನು ಸಂಗ್ರಹಿಸಲು ಬಳಸುವ ಬಫರ್‌ನ ಕೆಲವು ಫೀಲ್ಡ್‌ಗಳನ್ನು ಇದು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ. ಒಂದು ಬೈಟ್ ಅರೇ ಇದೆ, `_sfudBuffer`, ಇದಕ್ಕೆ ಡೇಟಾವನ್ನು ಬರೆಯಲಾಗುತ್ತದೆ. ಇದು ತುಂಬಿದಾಗ, ಡೇಟಾವನ್ನು ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಗೆ ಬರೆಯಲಾಗುತ್ತದೆ. ಈ `_sfudBufferPos` ಫೀಲ್ಡ್, ಈ ಬಫರ್‌ನಲ್ಲಿ ಪ್ರಸ್ತುತ ಬರೆಯಬೇಕಾದ ಸ್ಥಳವನ್ನು ಸಂಗ್ರಹಿಸುತ್ತದೆ; ಮತ್ತು `_sfudBufferWritePos` ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಯಲ್ಲಿ ಬರೆಯಬೇಕಾದ ಸ್ಥಳವನ್ನು ಸಂಗ್ರಹಿಸುತ್ತದೆ. `_flash` ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಗೆ ಬರೆಯಲು ಇದು ಅದರ ಪಾಯಿಂಟರ್ ಆಗಿದೆ — ಕೆಲವು ಮೈಕ್ರೋಕಂಟ್ರೋಲರ್‌ಗಳಲ್ಲಿ ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿ ಚಿಪ್‌ಗಳಿರುತ್ತವೆ.

1. ಈ ವಿಧಾನವನ್ನು ಸೇರಿಸಿ `public` ಈ ಕ್ಲಾಸ್ ಅನ್ನು ಆರಂಭಿಸಲು ವಿಭಾಗ:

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

    ಇದು Wio Terminal ನಲ್ಲಿನ ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಯನ್ನು ಬರೆಯಲು ಕಾನ್ಫಿಗರ್ ಮಾಡುತ್ತದೆ ಮತ್ತು ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಯ ಗ್ರೇನ್ ಗಾತ್ರದ ಆಧಾರದ ಮೇಲೆ ಬಫರ್‌ಗಳನ್ನು ಹೊಂದಿಸುತ್ತದೆ. ಇದು `init` ವಿಧಾನದಲ್ಲಿದೆ; ಕನ್ಸ್ಟ್ರಕ್ಟರ್‌ನಲ್ಲಿ ಅಲ್ಲ, ಏಕೆಂದರೆ ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಯನ್ನು ಹೊಂದಿಸಿದ ನಂತರ ಇದನ್ನು ಕರೆಯಬೇಕಾಗುತ್ತದೆ `setup` ಕಾರ್ಯದಲ್ಲಿ.

1. ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ `public` ವಿಭಾಗ:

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

    ಈ ಕೋಡ್ ಫ್ಲ್ಯಾಶ್ ಸಂಗ್ರಹ ವ್ಯವಸ್ಥೆಗೆ ಬೈಟ್‌ಗಳನ್ನು ಬರೆಯುವ ವಿಧಾನಗಳನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ. ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಗೆ ಸರಿಯಾದ ಗಾತ್ರದ ಇನ್-ಮೆಮೊರಿ ಬಫರ್‌ಗೆ ಬರೆಯುವ ಮೂಲಕ ಇದು ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ. ಬಫರ್ ತುಂಬಿದಾಗ, ಆ ಸ್ಥಳದಲ್ಲಿರುವ ಯಾವುದೇ ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಡೇಟಾವನ್ನು ಅಳಿಸಿ, ಅದನ್ನು ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಗೆ ಬರೆಯಲಾಗುತ್ತದೆ. ಅಪೂರ್ಣ ಬಫರ್ ಅನ್ನು ಬರೆಯಲು ಒಂದು `flushSfudBuffer` ವಿಧಾನವೂ ಇದೆ; ಏಕೆಂದರೆ ಸೆರೆಹಿಡಿಯುವ ಡೇಟಾದ ಗಾತ್ರವು ಗ್ರೇನ್ ಗಾತ್ರದ ನಿಖರ ಗುಣಕವಾಗಿರುವುದಿಲ್ಲ. ಹೀಗಾಗಿ ಡೇಟಾದ ಕೊನೆಯ ಭಾಗವನ್ನೂ ಬರೆಯಬೇಕಾಗುತ್ತದೆ.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### ಕಾರ್ಯ - ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯುವಿಕೆಯನ್ನು ಹೊಂದಿಸಿ

1. ಇದರಲ್ಲಿ ಹೊಸ ಫೈಲ್ ರಚಿಸಿ `src` ಫೋಲ್ಡರ್‌ಗೆ ಈ ಹೆಸರಿಡಿ `config.h`.

1. ಈ ಫೈಲ್‌ನ ಆರಂಭಕ್ಕೆ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    ಈ ಕೋಡ್ ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯಲು ಕೆಲವು ಸ್ಥಿರಾಂಕಗಳನ್ನು ಹೊಂದಿಸುತ್ತದೆ.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. ಇದರಲ್ಲಿ ಹೊಸ ಫೈಲ್ ರಚಿಸಿ `src` ಫೋಲ್ಡರ್‌ಗೆ ಈ ಹೆಸರಿಡಿ `mic.h`.

1. ಈ ಫೈಲ್‌ನ ಆರಂಭಕ್ಕೆ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    ಇದು ಅಗತ್ಯವಿರುವ ಕೆಲವು ಹೆಡರ್ ಫೈಲ್‌ಗಳನ್ನು ಸೇರಿಸುತ್ತದೆ; ಅವುಗಳಲ್ಲಿ `config.h` ಮತ್ತು `FlashWriter` ಹೆಡರ್ ಫೈಲ್‌ಗಳೂ ಸೇರಿವೆ.

1. ಇದನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಲು ಕೆಳಗಿನದನ್ನು ಸೇರಿಸಿ `Mic` ಮೈಕ್ರೊಫೋನ್‌ನಿಂದ ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯಬಲ್ಲ ಕ್ಲಾಸ್:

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

    ರೆಕಾರ್ಡಿಂಗ್ ಪ್ರಾರಂಭವಾಗಿದೆಯೇ ಮತ್ತು ರೆಕಾರ್ಡಿಂಗ್ ಬಳಸಲು ಸಿದ್ಧವಾಗಿದೆಯೇ ಎಂಬುದನ್ನು ಗಮನಿಸಲು ಈ ಕ್ಲಾಸ್‌ನಲ್ಲಿ ಈಗ ಕೇವಲ ಒಂದೆರಡು ಫೀಲ್ಡ್‌ಗಳಿವೆ. DMAC ಹೊಂದಿಸಿದಾಗ, ಅದು ಮೆಮೊರಿ ಬಫರ್‌ಗಳಿಗೆ ನಿರಂತರವಾಗಿ ಬರೆಯುತ್ತದೆ. ಆದ್ದರಿಂದ, `_isRecording` ಫ್ಲ್ಯಾಗ್ ಇವುಗಳನ್ನು ಸಂಸ್ಕರಿಸಬೇಕೇ ಅಥವಾ ನಿರ್ಲಕ್ಷಿಸಬೇಕೇ ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ. ಅಗತ್ಯವಿರುವ 4 ಸೆಕೆಂಡುಗಳ ಆಡಿಯೊ ಸೆರೆಹಿಡಿದಾಗ `_isRecordingReady` ಫ್ಲ್ಯಾಗ್ ಅನ್ನು ಹೊಂದಿಸಲಾಗುತ್ತದೆ. `_writer` ಫೀಲ್ಡ್ ಅನ್ನು ಆಡಿಯೊ ಡೇಟಾವನ್ನು ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಗೆ ಉಳಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ.

    A global variable is then declared for an instance of the `Mic` class.

1. ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು ಸೇರಿಸಿ `private` ವಿಭಾಗದಲ್ಲಿ `Mic` ಕ್ಲಾಸ್:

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

    ಈ ಕೋಡ್ ಒಂದು `configureDmaAdc` ವಿಧಾನವನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ. ಇದು DMAC ಅನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಿ, ಅದನ್ನು ADC ಗೆ ಸಂಪರ್ಕಿಸುತ್ತದೆ ಮತ್ತು ಪರ್ಯಾಯವಾಗಿ ಬಳಸುವ ಎರಡು ವಿಭಿನ್ನ ಬಫರ್‌ಗಳನ್ನು ತುಂಬುವಂತೆ ಹೊಂದಿಸುತ್ತದೆ, `_adc_buf_0` ಮತ್ತು `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. ಇದರ ಕೆಳಗೆ, ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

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

    ಈ ಕೋಡ್ WAV ಹೆಡರ್ ಅನ್ನು 44 ಬೈಟ್‌ಗಳ ಮೆಮೊರಿ ಬಳಸುವ struct ಆಗಿ ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ. ಆಡಿಯೊ ಫೈಲ್‌ನ ದರ, ಗಾತ್ರ ಮತ್ತು ಚಾನೆಲ್‌ಗಳ ಸಂಖ್ಯೆಯ ವಿವರಗಳನ್ನು ಇದರಲ್ಲಿ ಬರೆಯುತ್ತದೆ. ನಂತರ ಈ ಹೆಡರ್ ಅನ್ನು ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಗೆ ಬರೆಯಲಾಗುತ್ತದೆ

1. ಈ ಕೋಡ್‌ನ ಕೆಳಗೆ, ಆಡಿಯೊ ಬಫರ್‌ಗಳು ಸಂಸ್ಕರಣೆಗೆ ಸಿದ್ಧವಾದಾಗ ಕರೆಯಬೇಕಾದ ವಿಧಾನವನ್ನು ಘೋಷಿಸಲು ಕೆಳಗಿನದನ್ನು ಸೇರಿಸಿ:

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

    ಆಡಿಯೊ ಬಫರ್‌ಗಳು ADC ನಿಂದ ಬಂದ ಆಡಿಯೊವನ್ನು ಹೊಂದಿರುವ 16-ಬಿಟ್ ಪೂರ್ಣಾಂಕಗಳ ಅರೇಗಳಾಗಿವೆ. ADC 12-ಬಿಟ್ ಸಹಿ ಇಲ್ಲದ ಮೌಲ್ಯಗಳನ್ನು ನೀಡುತ್ತದೆ (0-1023), ಆದ್ದರಿಂದ ಇವುಗಳನ್ನು 16-ಬಿಟ್ ಸಹಿತ ಮೌಲ್ಯಗಳಾಗಿ ಪರಿವರ್ತಿಸಿ, ನಂತರ ಕಚ್ಚಾ ಬೈನರಿ ಡೇಟಾವಾಗಿ ಸಂಗ್ರಹಿಸಲು 2 ಬೈಟ್‌ಗಳಾಗಿ ಪರಿವರ್ತಿಸಬೇಕು.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. ಇದರ `public` ವಿಭಾಗದಲ್ಲಿ `Mic` ಕ್ಲಾಸ್‌ಗೆ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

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

    ಬಫರ್‌ಗಳನ್ನು ಸಂಸ್ಕರಿಸುವಂತೆ ನಿಮ್ಮ ಕೋಡ್‌ಗೆ ತಿಳಿಸಲು DMAC ಈ ಕೋಡ್ ಅನ್ನು ಕರೆಯುತ್ತದೆ. ಸಂಸ್ಕರಿಸಲು ಡೇಟಾ ಇದೆಯೇ ಎಂದು ಇದು ಪರಿಶೀಲಿಸಿ, ಸಂಬಂಧಿತ ಬಫರ್‌ನೊಂದಿಗೆ `audioCallback` ವಿಧಾನವನ್ನು ಕರೆಯುತ್ತದೆ.

1. ಕ್ಲಾಸ್‌ನ ಹೊರಗೆ, `Mic mic;` ಘೋಷಣೆಯ ನಂತರ, ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    ಇದನ್ನು `DMAC_1_Handler` ಬಫರ್‌ಗಳು ಸಂಸ್ಕರಣೆಗೆ ಸಿದ್ಧವಾದಾಗ DMAC ಕರೆಯುತ್ತದೆ. ಈ ಫಂಕ್ಷನ್ ಅನ್ನು ಹೆಸರಿನ ಮೂಲಕ ಹುಡುಕಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಕರೆಯಲು ಸಾಧ್ಯವಾಗುವಂತೆ ಇದು ಅಸ್ತಿತ್ವದಲ್ಲಿದ್ದರೆ ಸಾಕು.

1. ಕೆಳಗಿನ ಎರಡು ವಿಧಾನಗಳನ್ನು ಸೇರಿಸಿ `public` ವಿಭಾಗದಲ್ಲಿ `Mic` ಕ್ಲಾಸ್:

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

    ಈ `init` ವಿಧಾನವು `Mic` ಕ್ಲಾಸ್ ಅನ್ನು ಆರಂಭಿಸುವ ಕೋಡ್ ಅನ್ನು ಒಳಗೊಂಡಿದೆ. ಈ ವಿಧಾನವು Mic ಪಿನ್‌ಗೆ ಸರಿಯಾದ ವೋಲ್ಟೇಜ್ ಹೊಂದಿಸಿ, ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿ ರೈಟರ್ ಅನ್ನು ಸಿದ್ಧಪಡಿಸಿ, WAV ಫೈಲ್ ಹೆಡರ್ ಬರೆಯುತ್ತದೆ ಮತ್ತು DMAC ಅನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡುತ್ತದೆ. ಆಡಿಯೊ ಸೆರೆಹಿಡಿದು ಬಳಸಿದ ನಂತರ, `reset` ವಿಧಾನವು ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಯನ್ನು ಮರುಹೊಂದಿಸಿ ಹೆಡರ್ ಅನ್ನು ಮತ್ತೆ ಬರೆಯುತ್ತದೆ.

### ಕಾರ್ಯ - ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯಿರಿ

1. ಇದರ `main.cpp` ಫೈಲ್‌ನಲ್ಲಿ, ಇದಕ್ಕಾಗಿ include ನಿರ್ದೇಶನವನ್ನು ಸೇರಿಸಿ `mic.h` ಹೆಡರ್ ಫೈಲ್:

    ```cpp
    #include "mic.h"
    ```

1. ಇದರ `setup` ಫಂಕ್ಷನ್‌ನಲ್ಲಿ, C ಬಟನ್ ಅನ್ನು ಆರಂಭಿಸಿ. ಈ ಬಟನ್ ಒತ್ತಿದಾಗ ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯುವಿಕೆ ಪ್ರಾರಂಭವಾಗಿ 4 ಸೆಕೆಂಡುಗಳವರೆಗೆ ಮುಂದುವರಿಯುತ್ತದೆ:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. ಇದರ ಕೆಳಗೆ, ಮೈಕ್ರೊಫೋನ್ ಅನ್ನು ಆರಂಭಿಸಿ; ನಂತರ ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯಲು ಸಿದ್ಧವಾಗಿದೆ ಎಂದು ಕನ್ಸೋಲ್‌ನಲ್ಲಿ ಮುದ್ರಿಸಿ:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. ಇದರ ಮೇಲ್ಭಾಗದಲ್ಲಿ `loop` ಫಂಕ್ಷನ್, ಸೆರೆಹಿಡಿದ ಆಡಿಯೊವನ್ನು ಸಂಸ್ಕರಿಸಲು ಫಂಕ್ಷನ್ ಅನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಿ. ಈಗ ಇದು ಏನನ್ನೂ ಮಾಡುವುದಿಲ್ಲ, ಆದರೆ ಪಾಠದ ಮುಂದಿನ ಭಾಗದಲ್ಲಿ ಭಾಷಣವನ್ನು ಪಠ್ಯವಾಗಿ ಪರಿವರ್ತಿಸಲು ಕಳುಹಿಸುತ್ತದೆ:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. ಕೆಳಗಿನದನ್ನು ಸೇರಿಸಿ `loop` ಫಂಕ್ಷನ್:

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

    ಈ ಕೋಡ್ C ಬಟನ್ ಅನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ. ಅದನ್ನು ಒತ್ತಿದ್ದರೆ ಮತ್ತು ರೆಕಾರ್ಡಿಂಗ್ ಪ್ರಾರಂಭವಾಗಿಲ್ಲದಿದ್ದರೆ, `_isRecording` ಫೀಲ್ಡ್‌ನ `Mic` ಕ್ಲಾಸ್ ಅನ್ನು true ಎಂದು ಹೊಂದಿಸಲಾಗುತ್ತದೆ. ಇದರಿಂದ `audioCallback` ವಿಧಾನವು `Mic` ಕ್ಲಾಸ್‌ನ ಆಡಿಯೊವನ್ನು 4 ಸೆಕೆಂಡುಗಳವರೆಗೆ ಸೆರೆಹಿಡಿಯುವಂತೆ ಮಾಡುತ್ತದೆ. 4 ಸೆಕೆಂಡುಗಳ ಆಡಿಯೊ ಸೆರೆಹಿಡಿದ ನಂತರ, `_isRecording` ಫೀಲ್ಡ್ ಅನ್ನು false ಎಂದು ಹೊಂದಿಸಲಾಗುತ್ತದೆ ಮತ್ತು `_isRecordingReady` ಫೀಲ್ಡ್ ಅನ್ನು true ಎಂದು ಹೊಂದಿಸಲಾಗುತ್ತದೆ. ನಂತರ ಇದನ್ನು `loop` ಫಂಕ್ಷನ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ; ಅದು true ಆಗಿದ್ದರೆ, `processAudio` ಫಂಕ್ಷನ್ ಅನ್ನು ಕರೆದು, ನಂತರ ಮೈಕ್ ಕ್ಲಾಸ್ ಅನ್ನು ಮರುಹೊಂದಿಸಲಾಗುತ್ತದೆ.

1. ಈ ಕೋಡ್ ಅನ್ನು ಬಿಲ್ಡ್ ಮಾಡಿ, ನಿಮ್ಮ Wio Terminal ಗೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ, ಸೀರಿಯಲ್ ಮಾನಿಟರ್ ಮೂಲಕ ಪರೀಕ್ಷಿಸಿ. C ಬಟನ್ ಒತ್ತಿ (ಎಡಭಾಗದಲ್ಲಿರುವ, ಪವರ್ ಸ್ವಿಚ್‌ಗೆ ಹತ್ತಿರದ ಬಟನ್)ಮತ್ತು ಮಾತನಾಡಿ. 4 ಸೆಕೆಂಡುಗಳ ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯಲಾಗುತ್ತದೆ.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 ಈ ಕೋಡ್ ಅನ್ನು ನೀವು [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಕಾಣಬಹುದು.

😀 ನಿಮ್ಮ ಆಡಿಯೊ ರೆಕಾರ್ಡಿಂಗ್ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಯಿತು!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->