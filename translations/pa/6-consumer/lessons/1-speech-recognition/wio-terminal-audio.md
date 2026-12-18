# ਆਡੀਓ ਕੈਪਚਰ ਕਰੋ - Wio Terminal

ਇਸ ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ ਆਪਣੇ Wio Terminal ਉੱਤੇ ਆਡੀਓ ਕੈਪਚਰ ਕਰਨ ਲਈ ਕੋਡ ਲਿਖੋਗੇ। ਆਡੀਓ ਕੈਪਚਰ ਨੂੰ Wio Terminal ਦੇ ਉੱਪਰਲੇ ਬਟਨਾਂ ਵਿੱਚੋਂ ਇੱਕ ਨਾਲ ਕੰਟਰੋਲ ਕੀਤਾ ਜਾਵੇਗਾ।

## ਆਡੀਓ ਕੈਪਚਰ ਕਰਨ ਲਈ ਡਿਵਾਈਸ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ

ਤੁਸੀਂ C++ ਕੋਡ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਤੋਂ ਆਡੀਓ ਕੈਪਚਰ ਕਰ ਸਕਦੇ ਹੋ। Wio Terminal ਵਿੱਚ ਸਿਰਫ਼ 192KB RAM ਹੈ, ਜੋ ਕੁਝ ਸਕਿੰਟਾਂ ਤੋਂ ਵੱਧ ਆਡੀਓ ਕੈਪਚਰ ਕਰਨ ਲਈ ਕਾਫ਼ੀ ਨਹੀਂ ਹੈ। ਇਸ ਵਿੱਚ 4MB ਫਲੈਸ਼ ਮੈਮੋਰੀ ਵੀ ਹੈ, ਇਸ ਲਈ ਇਸਦੀ ਵਰਤੋਂ ਕੈਪਚਰ ਕੀਤੇ ਆਡੀਓ ਨੂੰ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਵਿੱਚ ਸੰਭਾਲਣ ਲਈ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ।

ਬਿਲਟ-ਇਨ ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਇੱਕ ਐਨਾਲਾਗ ਸਿਗਨਲ ਕੈਪਚਰ ਕਰਦਾ ਹੈ, ਜਿਸਨੂੰ ਡਿਜ਼ਿਟਲ ਸਿਗਨਲ ਵਿੱਚ ਬਦਲਿਆ ਜਾਂਦਾ ਹੈ ਤਾਂ ਜੋ Wio Terminal ਇਸਦੀ ਵਰਤੋਂ ਕਰ ਸਕੇ। ਆਡੀਓ ਕੈਪਚਰ ਕਰਦੇ ਸਮੇਂ, ਡਾਟਾ ਸਹੀ ਸਮੇਂ ਉੱਤੇ ਕੈਪਚਰ ਕਰਨਾ ਲਾਜ਼ਮੀ ਹੈ—ਮਿਸਾਲ ਵਜੋਂ, 16KHz ਉੱਤੇ ਆਡੀਓ ਕੈਪਚਰ ਕਰਨ ਲਈ, ਆਡੀਓ ਨੂੰ ਹਰ ਸਕਿੰਟ ਬਿਲਕੁਲ 16,000 ਵਾਰ, ਹਰ ਨਮੂਨੇ ਵਿਚਕਾਰ ਬਰਾਬਰ ਅੰਤਰਾਲਾਂ ਨਾਲ ਕੈਪਚਰ ਕਰਨਾ ਪੈਂਦਾ ਹੈ। ਇਹ ਕੰਮ ਕਰਨ ਲਈ ਆਪਣਾ ਕੋਡ ਵਰਤਣ ਦੀ ਬਜਾਏ, ਤੁਸੀਂ ਡਾਇਰੈਕਟ ਮੈਮੋਰੀ ਐਕਸੈੱਸ ਕੰਟਰੋਲਰ ਦੀ ਵਰਤੋਂ ਕਰ ਸਕਦੇ ਹੋ (DMAC)। ਇਹ ਇੱਕ ਸਰਕਟਰੀ ਹੈ ਜੋ ਕਿਤੇ ਤੋਂ ਸਿਗਨਲ ਕੈਪਚਰ ਕਰਕੇ ਮੈਮੋਰੀ ਵਿੱਚ ਲਿਖ ਸਕਦੀ ਹੈ, ਬਿਨਾਂ ਪ੍ਰੋਸੈਸਰ ਉੱਤੇ ਚੱਲ ਰਹੇ ਤੁਹਾਡੇ ਕੋਡ ਵਿੱਚ ਰੁਕਾਵਟ ਪਾਏ।

✅ DMA ਬਾਰੇ ਹੋਰ ਪੜ੍ਹੋ [ਵਿਕੀਪੀਡੀਆ ਦੇ ਡਾਇਰੈਕਟ ਮੈਮੋਰੀ ਐਕਸੈੱਸ ਪੰਨੇ ਉੱਤੇ](https://wikipedia.org/wiki/Direct_memory_access).

![ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਤੋਂ ਆਡੀਓ ADC ਵਿੱਚ ਜਾਂਦਾ ਹੈ ਅਤੇ ਫਿਰ DMAC ਤੱਕ। ਇਹ ਡਾਟਾ ਇੱਕ ਬਫ਼ਰ ਵਿੱਚ ਲਿਖਦਾ ਹੈ। ਜਦੋਂ ਇਹ ਬਫ਼ਰ ਭਰ ਜਾਂਦਾ ਹੈ, ਤਾਂ ਇਸਨੂੰ ਪ੍ਰੋਸੈਸ ਕੀਤਾ ਜਾਂਦਾ ਹੈ ਅਤੇ DMAC ਦੂਜੇ ਬਫ਼ਰ ਵਿੱਚ ਲਿਖਦਾ ਹੈ](../../../../../translated_images/pa/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC ADC ਤੋਂ ਨਿਸ਼ਚਿਤ ਅੰਤਰਾਲਾਂ ਉੱਤੇ ਆਡੀਓ ਕੈਪਚਰ ਕਰ ਸਕਦਾ ਹੈ, ਜਿਵੇਂ 16KHz ਆਡੀਓ ਲਈ ਹਰ ਸਕਿੰਟ 16,000 ਵਾਰ। ਇਹ ਕੈਪਚਰ ਕੀਤਾ ਡਾਟਾ ਪਹਿਲਾਂ ਤੋਂ ਨਿਰਧਾਰਤ ਮੈਮੋਰੀ ਬਫ਼ਰ ਵਿੱਚ ਲਿਖ ਸਕਦਾ ਹੈ ਅਤੇ ਜਦੋਂ ਇਹ ਭਰ ਜਾਂਦਾ ਹੈ, ਤਾਂ ਇਸਨੂੰ ਤੁਹਾਡੇ ਕੋਡ ਵੱਲੋਂ ਪ੍ਰੋਸੈਸ ਕਰਨ ਲਈ ਉਪਲਬਧ ਕਰਵਾ ਸਕਦਾ ਹੈ। ਇਸ ਮੈਮੋਰੀ ਦੀ ਵਰਤੋਂ ਨਾਲ ਆਡੀਓ ਕੈਪਚਰ ਕਰਨ ਵਿੱਚ ਦੇਰੀ ਹੋ ਸਕਦੀ ਹੈ, ਪਰ ਤੁਸੀਂ ਕਈ ਬਫ਼ਰ ਸੈੱਟ ਕਰ ਸਕਦੇ ਹੋ। DMAC ਬਫ਼ਰ 1 ਵਿੱਚ ਲਿਖਦਾ ਹੈ, ਫਿਰ ਜਦੋਂ ਇਹ ਭਰ ਜਾਂਦਾ ਹੈ, ਤਾਂ ਤੁਹਾਡੇ ਕੋਡ ਨੂੰ ਬਫ਼ਰ 1 ਪ੍ਰੋਸੈਸ ਕਰਨ ਲਈ ਸੂਚਿਤ ਕਰਦਾ ਹੈ, ਜਦਕਿ DMAC ਬਫ਼ਰ 2 ਵਿੱਚ ਲਿਖਦਾ ਰਹਿੰਦਾ ਹੈ। ਜਦੋਂ ਬਫ਼ਰ 2 ਭਰ ਜਾਂਦਾ ਹੈ, ਤਾਂ ਇਹ ਤੁਹਾਡੇ ਕੋਡ ਨੂੰ ਸੂਚਿਤ ਕਰਦਾ ਹੈ ਅਤੇ ਮੁੜ ਬਫ਼ਰ 1 ਵਿੱਚ ਲਿਖਣਾ ਸ਼ੁਰੂ ਕਰਦਾ ਹੈ। ਇਸ ਤਰ੍ਹਾਂ, ਜੇਕਰ ਤੁਸੀਂ ਹਰ ਬਫ਼ਰ ਨੂੰ ਉਸਨੂੰ ਭਰਨ ਵਿੱਚ ਲੱਗਣ ਵਾਲੇ ਸਮੇਂ ਤੋਂ ਘੱਟ ਸਮੇਂ ਵਿੱਚ ਪ੍ਰੋਸੈਸ ਕਰ ਲੈਂਦੇ ਹੋ, ਤਾਂ ਕੋਈ ਡਾਟਾ ਨਹੀਂ ਗੁਆਓਗੇ।

ਹਰ ਬਫ਼ਰ ਕੈਪਚਰ ਹੋਣ ਤੋਂ ਬਾਅਦ, ਇਸਨੂੰ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਵਿੱਚ ਲਿਖਿਆ ਜਾ ਸਕਦਾ ਹੈ। ਫਲੈਸ਼ ਮੈਮੋਰੀ ਵਿੱਚ ਲਿਖਣ ਲਈ ਨਿਰਧਾਰਤ ਪਤੇ ਵਰਤਣੇ ਪੈਂਦੇ ਹਨ, ਅਤੇ ਇਹ ਦੱਸਣਾ ਪੈਂਦਾ ਹੈ ਕਿ ਕਿੱਥੇ ਲਿਖਣਾ ਹੈ ਅਤੇ ਕਿੰਨਾ ਲਿਖਣਾ ਹੈ—ਇਹ ਮੈਮੋਰੀ ਵਿੱਚ ਬਾਈਟਾਂ ਦੀ ਐਰੇ ਨੂੰ ਅੱਪਡੇਟ ਕਰਨ ਵਰਗਾ ਹੈ। ਫਲੈਸ਼ ਮੈਮੋਰੀ ਵਿੱਚ ਗ੍ਰੈਨਿਊਲੈਰਿਟੀ ਹੁੰਦੀ ਹੈ, ਜਿਸਦਾ ਮਤਲਬ ਹੈ ਕਿ ਮਿਟਾਉਣ ਅਤੇ ਲਿਖਣ ਦੀਆਂ ਕਾਰਵਾਈਆਂ ਲਈ ਸਿਰਫ਼ ਨਿਸ਼ਚਿਤ ਆਕਾਰ ਦੀ ਲੋੜ ਹੀ ਨਹੀਂ, ਸਗੋਂ ਉਸ ਆਕਾਰ ਅਨੁਸਾਰ ਅਲਾਈਨਮੈਂਟ ਵੀ ਲਾਜ਼ਮੀ ਹੈ। ਉਦਾਹਰਨ ਵਜੋਂ, ਜੇ ਗ੍ਰੈਨਿਊਲੈਰਿਟੀ 4096 ਬਾਈਟ ਹੈ ਅਤੇ ਤੁਸੀਂ ਪਤਾ 4200 ਉੱਤੇ ਮਿਟਾਉਣ ਦੀ ਬੇਨਤੀ ਕਰਦੇ ਹੋ, ਤਾਂ ਪਤਾ 4096 ਤੋਂ 8192 ਤੱਕ ਦਾ ਸਾਰਾ ਡਾਟਾ ਮਿਟ ਸਕਦਾ ਹੈ। ਇਸਦਾ ਮਤਲਬ ਹੈ ਕਿ ਜਦੋਂ ਤੁਸੀਂ ਆਡੀਓ ਡਾਟਾ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਵਿੱਚ ਲਿਖਦੇ ਹੋ, ਤਾਂ ਇਸਨੂੰ ਸਹੀ ਆਕਾਰ ਦੇ ਹਿੱਸਿਆਂ ਵਿੱਚ ਲਿਖਣਾ ਪੈਂਦਾ ਹੈ।

### ਕੰਮ - ਫਲੈਸ਼ ਮੈਮੋਰੀ ਕੌਂਫਿਗਰ ਕਰੋ

1. PlatformIO ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਇੱਕ ਬਿਲਕੁਲ ਨਵਾਂ Wio Terminal ਪ੍ਰੋਜੈਕਟ ਬਣਾਓ। ਇਸ ਪ੍ਰੋਜੈਕਟ ਦਾ ਨਾਮ ਰੱਖੋ `smart-timer`। ਇਸ ਵਿੱਚ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ `setup` ਫੰਕਸ਼ਨ, ਤਾਂ ਜੋ ਸੀਰੀਅਲ ਪੋਰਟ ਕੌਂਫਿਗਰ ਹੋ ਸਕੇ।

1. ਹੇਠ ਲਿਖੀਆਂ ਲਾਇਬ੍ਰੇਰੀ ਨਿਰਭਰਤਾਵਾਂ ਸ਼ਾਮਲ ਕਰੋ `platformio.ini` ਫਾਈਲ, ਤਾਂ ਜੋ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਤੱਕ ਪਹੁੰਚ ਮਿਲੇ:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. ਖੋਲ੍ਹੋ `main.cpp` ਫਾਈਲ ਅਤੇ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਲਾਇਬ੍ਰੇਰੀ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ include ਡਾਇਰੈਕਟਿਵ ਫਾਈਲ ਦੇ ਸਿਖਰ ਉੱਤੇ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD ਦਾ ਪੂਰਾ ਨਾਮ Serial Flash Universal Driver ਹੈ। ਇਹ ਇੱਕ ਲਾਇਬ੍ਰੇਰੀ ਹੈ ਜੋ ਸਾਰੀਆਂ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਚਿੱਪਾਂ ਨਾਲ ਕੰਮ ਕਰਨ ਲਈ ਬਣਾਈ ਗਈ ਹੈ

1. ਵਿੱਚ `setup` ਫੰਕਸ਼ਨ, ਫਲੈਸ਼ ਸਟੋਰੇਜ ਲਾਇਬ੍ਰੇਰੀ ਸੈੱਟ ਅੱਪ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    ਇਹ ਲੂਪ ਤਦ ਤੱਕ ਚੱਲਦਾ ਹੈ ਜਦੋਂ ਤੱਕ SFUD ਲਾਇਬ੍ਰੇਰੀ ਸ਼ੁਰੂ ਨਹੀਂ ਹੋ ਜਾਂਦੀ, ਫਿਰ ਤੇਜ਼ ਪੜ੍ਹਨ ਦੀ ਸਹੂਲਤ ਚਾਲੂ ਕਰਦਾ ਹੈ। ਬਿਲਟ-ਇਨ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਤੱਕ Queued Serial Peripheral Interface (QSPI)ਰਾਹੀਂ ਪਹੁੰਚਿਆ ਜਾ ਸਕਦਾ ਹੈ। ਇਹ SPI ਕੰਟਰੋਲਰ ਦੀ ਇੱਕ ਕਿਸਮ ਹੈ ਜੋ ਪ੍ਰੋਸੈਸਰ ਦੀ ਘੱਟ ਤੋਂ ਘੱਟ ਵਰਤੋਂ ਨਾਲ ਕਤਾਰ ਰਾਹੀਂ ਲਗਾਤਾਰ ਪਹੁੰਚ ਦੀ ਆਗਿਆ ਦਿੰਦੀ ਹੈ। ਇਸ ਨਾਲ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਵਿੱਚ ਪੜ੍ਹਨਾ ਅਤੇ ਲਿਖਣਾ ਤੇਜ਼ ਹੋ ਜਾਂਦਾ ਹੈ।

1. ਵਿੱਚ ਇੱਕ ਨਵੀਂ ਫਾਈਲ ਬਣਾਓ `src` ਫੋਲਡਰ ਅਤੇ ਇਸਦਾ ਨਾਮ ਰੱਖੋ `flash_writer.h`.

1. ਇਸ ਫਾਈਲ ਦੇ ਸਿਖਰ ਉੱਤੇ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    ਇਸ ਵਿੱਚ ਕੁਝ ਲੋੜੀਂਦੀਆਂ ਹੈਡਰ ਫਾਈਲਾਂ ਸ਼ਾਮਲ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਨਾਲ ਸੰਚਾਰ ਕਰਨ ਲਈ SFUD ਲਾਇਬ੍ਰੇਰੀ ਦੀ ਹੈਡਰ ਫਾਈਲ ਵੀ ਸ਼ਾਮਲ ਹੈ

1. ਇਸ ਨਵੀਂ ਹੈਡਰ ਫਾਈਲ ਵਿੱਚ ਇੱਕ ਕਲਾਸ ਪਰਿਭਾਸ਼ਿਤ ਕਰੋ, ਜਿਸਦਾ ਨਾਮ ਹੋਵੇ `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. ਵਿੱਚ `private` ਸੈਕਸ਼ਨ, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    ਇਹ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਵਿੱਚ ਲਿਖਣ ਤੋਂ ਪਹਿਲਾਂ ਡਾਟਾ ਸੰਭਾਲਣ ਲਈ ਬਫ਼ਰ ਦੇ ਕੁਝ ਫੀਲਡ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ। ਇੱਕ ਬਾਈਟ ਐਰੇ ਹੈ, `_sfudBuffer`ਜਿਸ ਵਿੱਚ ਡਾਟਾ ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ; ਜਦੋਂ ਇਹ ਭਰ ਜਾਂਦਾ ਹੈ, ਤਾਂ ਡਾਟਾ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਵਿੱਚ ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ। `_sfudBufferPos` ਫੀਲਡ ਇਸ ਬਫ਼ਰ ਵਿੱਚ ਲਿਖਣ ਲਈ ਮੌਜੂਦਾ ਥਾਂ ਸੰਭਾਲਦਾ ਹੈ, ਅਤੇ `_sfudBufferWritePos` ਫਲੈਸ਼ ਮੈਮੋਰੀ ਵਿੱਚ ਲਿਖਣ ਵਾਲੀ ਥਾਂ ਸੰਭਾਲਦਾ ਹੈ। `_flash` ਫਲੈਸ਼ ਮੈਮੋਰੀ ਵੱਲ ਇੱਕ ਪੁਆਇੰਟਰ ਹੈ—ਕੁਝ ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰਾਂ ਵਿੱਚ ਕਈ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਚਿੱਪਾਂ ਹੁੰਦੀਆਂ ਹਨ।

1. ਹੇਠਾਂ ਦਿੱਤਾ ਮੈਥਡ ਸ਼ਾਮਲ ਕਰੋ `public` ਸੈਕਸ਼ਨ, ਤਾਂ ਜੋ ਇਸ ਕਲਾਸ ਨੂੰ ਸ਼ੁਰੂ ਕੀਤਾ ਜਾ ਸਕੇ:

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

    ਇਹ Wio Terminal ਦੀ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਨੂੰ ਲਿਖਣ ਲਈ ਕੌਂਫਿਗਰ ਕਰਦਾ ਹੈ ਅਤੇ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਦੇ ਗ੍ਰੇਨ ਆਕਾਰ ਦੇ ਆਧਾਰ ਉੱਤੇ ਬਫ਼ਰ ਸੈੱਟ ਅੱਪ ਕਰਦਾ ਹੈ। ਇਹ ਇੱਕ `init` ਮੈਥਡ ਹੈ, ਕੰਸਟਰਕਟਰ ਨਹੀਂ, ਕਿਉਂਕਿ ਇਸਨੂੰ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਸੈੱਟ ਅੱਪ ਹੋਣ ਤੋਂ ਬਾਅਦ ਕਾਲ ਕਰਨ ਦੀ ਲੋੜ ਹੈ `setup` ਫੰਕਸ਼ਨ।

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ `public` ਸੈਕਸ਼ਨ:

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

    ਇਹ ਕੋਡ ਫਲੈਸ਼ ਸਟੋਰੇਜ ਸਿਸਟਮ ਵਿੱਚ ਬਾਈਟਾਂ ਲਿਖਣ ਲਈ ਮੈਥਡ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ। ਇਹ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਲਈ ਸਹੀ ਆਕਾਰ ਦੇ ਇਨ-ਮੈਮੋਰੀ ਬਫ਼ਰ ਵਿੱਚ ਲਿਖਦਾ ਹੈ ਅਤੇ ਜਦੋਂ ਇਹ ਭਰ ਜਾਂਦਾ ਹੈ, ਤਾਂ ਇਸਨੂੰ ਉਸ ਥਾਂ ਦਾ ਮੌਜੂਦਾ ਡਾਟਾ ਮਿਟਾ ਕੇ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਵਿੱਚ ਲਿਖਦਾ ਹੈ। ਇੱਕ `flushSfudBuffer` ਅਧੂਰਾ ਬਫ਼ਰ ਲਿਖਣ ਲਈ ਵੀ ਹੈ, ਕਿਉਂਕਿ ਕੈਪਚਰ ਕੀਤਾ ਜਾ ਰਿਹਾ ਡਾਟਾ ਗ੍ਰੇਨ ਆਕਾਰ ਦੇ ਸਹੀ ਗੁਣਜਾਂ ਵਿੱਚ ਨਹੀਂ ਹੋਵੇਗਾ; ਇਸ ਲਈ ਡਾਟਾ ਦਾ ਆਖ਼ਰੀ ਹਿੱਸਾ ਵੀ ਲਿਖਣਾ ਪਵੇਗਾ।

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### ਕੰਮ - ਆਡੀਓ ਕੈਪਚਰ ਸੈੱਟ ਅੱਪ ਕਰੋ

1. ਵਿੱਚ ਇੱਕ ਨਵੀਂ ਫਾਈਲ ਬਣਾਓ `src` ਫੋਲਡਰ ਅਤੇ ਇਸਦਾ ਨਾਮ ਰੱਖੋ `config.h`.

1. ਇਸ ਫਾਈਲ ਦੇ ਸਿਖਰ ਉੱਤੇ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    ਇਹ ਕੋਡ ਆਡੀਓ ਕੈਪਚਰ ਲਈ ਕੁਝ ਸਥਿਰਾਂਕ ਸੈੱਟ ਕਰਦਾ ਹੈ।

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. ਵਿੱਚ ਇੱਕ ਨਵੀਂ ਫਾਈਲ ਬਣਾਓ `src` ਫੋਲਡਰ ਅਤੇ ਇਸਦਾ ਨਾਮ ਰੱਖੋ `mic.h`.

1. ਇਸ ਫਾਈਲ ਦੇ ਸਿਖਰ ਉੱਤੇ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    ਇਸ ਵਿੱਚ ਕੁਝ ਲੋੜੀਂਦੀਆਂ ਹੈਡਰ ਫਾਈਲਾਂ ਸ਼ਾਮਲ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ `config.h` ਅਤੇ `FlashWriter` ਹੈਡਰ ਫਾਈਲਾਂ ਸ਼ਾਮਲ ਹਨ।

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ, ਤਾਂ ਜੋ ਇੱਕ `Mic` ਕਲਾਸ ਪਰਿਭਾਸ਼ਿਤ ਹੋਵੇ ਜੋ ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਤੋਂ ਆਡੀਓ ਕੈਪਚਰ ਕਰ ਸਕਦੀ ਹੈ:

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

    ਇਸ ਕਲਾਸ ਵਿੱਚ ਇਸ ਵੇਲੇ ਸਿਰਫ਼ ਇਹ ਪਤਾ ਲਗਾਉਣ ਲਈ ਕੁਝ ਫੀਲਡ ਹਨ ਕਿ ਰਿਕਾਰਡਿੰਗ ਸ਼ੁਰੂ ਹੋਈ ਹੈ ਜਾਂ ਨਹੀਂ ਅਤੇ ਰਿਕਾਰਡਿੰਗ ਵਰਤੋਂ ਲਈ ਤਿਆਰ ਹੈ ਜਾਂ ਨਹੀਂ। ਜਦੋਂ DMAC ਸੈੱਟ ਅੱਪ ਹੁੰਦਾ ਹੈ, ਤਾਂ ਇਹ ਲਗਾਤਾਰ ਮੈਮੋਰੀ ਬਫ਼ਰਾਂ ਵਿੱਚ ਲਿਖਦਾ ਰਹਿੰਦਾ ਹੈ, ਇਸ ਲਈ `_isRecording` ਫਲੈਗ ਇਹ ਨਿਰਧਾਰਤ ਕਰਦਾ ਹੈ ਕਿ ਇਹਨਾਂ ਨੂੰ ਪ੍ਰੋਸੈਸ ਕਰਨਾ ਹੈ ਜਾਂ ਅਣਡਿੱਠਾ ਕਰਨਾ ਹੈ। `_isRecordingReady` ਫਲੈਗ ਉਦੋਂ ਸੈੱਟ ਹੋਵੇਗਾ ਜਦੋਂ ਲੋੜੀਂਦੇ 4 ਸਕਿੰਟਾਂ ਦਾ ਆਡੀਓ ਕੈਪਚਰ ਹੋ ਜਾਵੇਗਾ। `_writer` ਫੀਲਡ ਆਡੀਓ ਡਾਟਾ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਵਿੱਚ ਸੰਭਾਲਣ ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ।

    A global variable is then declared for an instance of the `Mic` class.

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ `private` ਦੇ ਸੈਕਸ਼ਨ ਵਿੱਚ `Mic` ਕਲਾਸ:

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

    ਇਹ ਕੋਡ ਇੱਕ `configureDmaAdc` ਮੈਥਡ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ ਜੋ DMAC ਨੂੰ ਕੌਂਫਿਗਰ ਕਰਦਾ ਹੈ, ਇਸਨੂੰ ADC ਨਾਲ ਜੋੜਦਾ ਹੈ ਅਤੇ ਇਸਨੂੰ ਵਾਰੋ-ਵਾਰੀ ਦੋ ਵੱਖ-ਵੱਖ ਬਫ਼ਰ ਭਰਨ ਲਈ ਸੈੱਟ ਕਰਦਾ ਹੈ, `_adc_buf_0` ਅਤੇ `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. ਇਸ ਤੋਂ ਹੇਠਾਂ, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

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

    ਇਹ ਕੋਡ WAV ਹੈਡਰ ਨੂੰ ਇੱਕ struct ਵਜੋਂ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ ਜੋ ਮੈਮੋਰੀ ਦੇ 44 ਬਾਈਟ ਲੈਂਦਾ ਹੈ। ਇਸ ਵਿੱਚ ਆਡੀਓ ਫਾਈਲ ਦੀ ਦਰ, ਆਕਾਰ ਅਤੇ ਚੈਨਲਾਂ ਦੀ ਗਿਣਤੀ ਬਾਰੇ ਵੇਰਵੇ ਲਿਖੇ ਜਾਂਦੇ ਹਨ। ਫਿਰ ਇਹ ਹੈਡਰ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਵਿੱਚ ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ

1. ਇਸ ਕੋਡ ਤੋਂ ਹੇਠਾਂ, ਆਡੀਓ ਬਫ਼ਰ ਪ੍ਰੋਸੈਸ ਕਰਨ ਲਈ ਤਿਆਰ ਹੋਣ ਉੱਤੇ ਕਾਲ ਕੀਤੇ ਜਾਣ ਵਾਲੇ ਮੈਥਡ ਨੂੰ ਘੋਸ਼ਿਤ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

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

    ਆਡੀਓ ਬਫ਼ਰ 16-ਬਿੱਟ ਇੰਟੀਜਰਾਂ ਦੀਆਂ ਐਰੇ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ ADC ਤੋਂ ਆਇਆ ਆਡੀਓ ਹੁੰਦਾ ਹੈ। ADC 12-ਬਿੱਟ ਅਨਸਾਈਨਡ ਮੁੱਲ ਦਿੰਦਾ ਹੈ (0-1023); ਇਸ ਲਈ ਇਹਨਾਂ ਨੂੰ 16-ਬਿੱਟ ਸਾਈਨਡ ਮੁੱਲਾਂ ਵਿੱਚ ਬਦਲਣਾ ਅਤੇ ਫਿਰ ਕੱਚੇ ਬਾਈਨਰੀ ਡਾਟੇ ਵਜੋਂ ਸੰਭਾਲਣ ਲਈ 2 ਬਾਈਟਾਂ ਵਿੱਚ ਬਦਲਣਾ ਪੈਂਦਾ ਹੈ।

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. ਦੇ `public` ਸੈਕਸ਼ਨ ਵਿੱਚ `Mic` ਕਲਾਸ, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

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

    DMAC ਇਸ ਕੋਡ ਨੂੰ ਤੁਹਾਡੇ ਕੋਡ ਨੂੰ ਬਫ਼ਰ ਪ੍ਰੋਸੈਸ ਕਰਨ ਲਈ ਕਹਿਣ ਵਾਸਤੇ ਕਾਲ ਕਰੇਗਾ। ਇਹ ਜਾਂਚਦਾ ਹੈ ਕਿ ਪ੍ਰੋਸੈਸ ਕਰਨ ਲਈ ਡਾਟਾ ਹੈ ਜਾਂ ਨਹੀਂ ਅਤੇ ਸੰਬੰਧਿਤ ਬਫ਼ਰ ਨਾਲ `audioCallback` ਮੈਥਡ ਨੂੰ ਕਾਲ ਕਰਦਾ ਹੈ।

1. ਕਲਾਸ ਤੋਂ ਬਾਹਰ, `Mic mic;` ਘੋਸ਼ਣਾ ਤੋਂ ਬਾਅਦ, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    ਨੂੰ `DMAC_1_Handler` DMAC ਉਦੋਂ ਕਾਲ ਕਰੇਗਾ ਜਦੋਂ ਬਫ਼ਰ ਪ੍ਰੋਸੈਸ ਕਰਨ ਲਈ ਤਿਆਰ ਹੋਣਗੇ। ਇਹ ਫੰਕਸ਼ਨ ਨਾਮ ਰਾਹੀਂ ਲੱਭਿਆ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਕਾਲ ਕੀਤੇ ਜਾਣ ਲਈ ਇਸਦਾ ਮੌਜੂਦ ਹੋਣਾ ਹੀ ਕਾਫ਼ੀ ਹੈ।

1. ਹੇਠਾਂ ਦਿੱਤੇ ਦੋ ਮੈਥਡ ਸ਼ਾਮਲ ਕਰੋ `public` ਦੇ ਸੈਕਸ਼ਨ ਵਿੱਚ `Mic` ਕਲਾਸ:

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

    ਇਸ `init` ਮੈਥਡ ਵਿੱਚ `Mic` ਕਲਾਸ ਨੂੰ ਸ਼ੁਰੂ ਕਰਨ ਵਾਲਾ ਕੋਡ ਹੈ। ਇਹ ਮੈਥਡ Mic ਪਿਨ ਲਈ ਸਹੀ ਵੋਲਟੇਜ ਸੈੱਟ ਕਰਦਾ ਹੈ, ਫਲੈਸ਼ ਮੈਮੋਰੀ ਰਾਈਟਰ ਸੈੱਟ ਅੱਪ ਕਰਦਾ ਹੈ, WAV ਫਾਈਲ ਹੈਡਰ ਲਿਖਦਾ ਹੈ ਅਤੇ DMAC ਕੌਂਫਿਗਰ ਕਰਦਾ ਹੈ। `reset` ਮੈਥਡ ਆਡੀਓ ਕੈਪਚਰ ਅਤੇ ਵਰਤੋਂ ਤੋਂ ਬਾਅਦ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਨੂੰ ਰੀਸੈੱਟ ਕਰਦਾ ਹੈ ਅਤੇ ਹੈਡਰ ਮੁੜ ਲਿਖਦਾ ਹੈ।

### ਕੰਮ - ਆਡੀਓ ਕੈਪਚਰ ਕਰੋ

1. ਵਿੱਚ `main.cpp` ਫਾਈਲ, ਅਤੇ `mic.h` ਹੈਡਰ ਫਾਈਲ ਲਈ ਇੱਕ include ਡਾਇਰੈਕਟਿਵ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    #include "mic.h"
    ```

1. ਵਿੱਚ `setup` ਫੰਕਸ਼ਨ, C ਬਟਨ ਸ਼ੁਰੂ ਕਰੋ। ਇਹ ਬਟਨ ਦਬਾਉਣ ਉੱਤੇ ਆਡੀਓ ਕੈਪਚਰ ਸ਼ੁਰੂ ਹੋਵੇਗਾ ਅਤੇ 4 ਸਕਿੰਟਾਂ ਤੱਕ ਜਾਰੀ ਰਹੇਗਾ:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. ਇਸ ਤੋਂ ਹੇਠਾਂ, ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਸ਼ੁਰੂ ਕਰੋ, ਫਿਰ ਕੰਸੋਲ ਉੱਤੇ ਸੁਨੇਹਾ ਛਾਪੋ ਕਿ ਆਡੀਓ ਕੈਪਚਰ ਕਰਨ ਲਈ ਤਿਆਰ ਹੈ:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. ਤੋਂ ਉੱਪਰ `loop` ਫੰਕਸ਼ਨ, ਕੈਪਚਰ ਕੀਤੇ ਆਡੀਓ ਨੂੰ ਪ੍ਰੋਸੈਸ ਕਰਨ ਲਈ ਇੱਕ ਫੰਕਸ਼ਨ ਪਰਿਭਾਸ਼ਿਤ ਕਰੋ। ਫਿਲਹਾਲ ਇਹ ਕੁਝ ਨਹੀਂ ਕਰਦਾ, ਪਰ ਬਾਅਦ ਵਿੱਚ ਇਸ ਪਾਠ ਵਿੱਚ ਇਹ ਭਾਸ਼ਣ ਨੂੰ ਟੈਕਸਟ ਵਿੱਚ ਬਦਲਣ ਲਈ ਭੇਜੇਗਾ:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ `loop` ਫੰਕਸ਼ਨ:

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

    ਇਹ ਕੋਡ C ਬਟਨ ਦੀ ਜਾਂਚ ਕਰਦਾ ਹੈ; ਜੇ ਇਹ ਦਬਾਇਆ ਗਿਆ ਹੋਵੇ ਅਤੇ ਰਿਕਾਰਡਿੰਗ ਸ਼ੁਰੂ ਨਾ ਹੋਈ ਹੋਵੇ, ਤਾਂ `_isRecording` ਫੀਲਡ `Mic` ਕਲਾਸ ਨੂੰ true ਸੈੱਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਇਸ ਨਾਲ `audioCallback` ਮੈਥਡ `Mic` ਕਲਾਸ ਦਾ ਆਡੀਓ ਸੰਭਾਲਦਾ ਰਹੇਗਾ, ਜਦੋਂ ਤੱਕ 4 ਸਕਿੰਟਾਂ ਦਾ ਆਡੀਓ ਕੈਪਚਰ ਨਹੀਂ ਹੋ ਜਾਂਦਾ। 4 ਸਕਿੰਟਾਂ ਦਾ ਆਡੀਓ ਕੈਪਚਰ ਹੋਣ ਤੋਂ ਬਾਅਦ, `_isRecording` ਫੀਲਡ ਨੂੰ false ਸੈੱਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ ਅਤੇ `_isRecordingReady` ਫੀਲਡ ਨੂੰ true ਸੈੱਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਫਿਰ ਇਸਦੀ ਜਾਂਚ `loop` ਫੰਕਸ਼ਨ ਵਿੱਚ ਕੀਤੀ ਜਾਂਦੀ ਹੈ; ਜੇ ਇਹ true ਹੋਵੇ, ਤਾਂ `processAudio` ਫੰਕਸ਼ਨ ਕਾਲ ਕੀਤਾ ਜਾਂਦਾ ਹੈ ਅਤੇ ਫਿਰ ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਕਲਾਸ ਰੀਸੈੱਟ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।

1. ਇਹ ਕੋਡ ਬਣਾਓ, ਇਸਨੂੰ ਆਪਣੇ Wio Terminal ਉੱਤੇ ਅੱਪਲੋਡ ਕਰੋ ਅਤੇ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਰਾਹੀਂ ਇਸਦੀ ਜਾਂਚ ਕਰੋ। C ਬਟਨ ਦਬਾਓ (ਇਹ ਖੱਬੇ ਪਾਸੇ ਵਾਲਾ ਬਟਨ ਹੈ, ਜੋ ਪਾਵਰ ਸਵਿੱਚ ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਹੈ)ਅਤੇ ਬੋਲੋ। 4 ਸਕਿੰਟਾਂ ਦਾ ਆਡੀਓ ਕੈਪਚਰ ਹੋ ਜਾਵੇਗਾ।

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ ਇਸ [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਤੁਹਾਡਾ ਆਡੀਓ ਰਿਕਾਰਡਿੰਗ ਪ੍ਰੋਗਰਾਮ ਸਫਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->