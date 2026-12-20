# Καταγραφή ήχου - Wio Terminal

Σε αυτό το μέρος του μαθήματος, θα γράψετε κώδικα για να καταγράψετε ήχο στο Wio Terminal. Η καταγραφή ήχου θα ελέγχεται από ένα από τα κουμπιά στο επάνω μέρος του Wio Terminal.

## Προγραμματισμός της συσκευής για καταγραφή ήχου

Μπορείτε να καταγράψετε ήχο από το μικρόφωνο χρησιμοποιώντας κώδικα C++. Το Wio Terminal διαθέτει μόνο 192 KB RAM, που δεν επαρκούν για την καταγραφή ήχου διάρκειας μεγαλύτερης από μερικά δευτερόλεπτα. Διαθέτει επίσης 4 MB μνήμης flash, οπότε μπορείτε να τη χρησιμοποιήσετε, αποθηκεύοντας εκεί τον ήχο που καταγράφετε.

Το ενσωματωμένο μικρόφωνο καταγράφει ένα αναλογικό σήμα, το οποίο μετατρέπεται σε ψηφιακό σήμα που μπορεί να χρησιμοποιήσει το Wio Terminal. Κατά την καταγραφή ήχου, τα δεδομένα πρέπει να καταγράφονται στον σωστό χρόνο — για παράδειγμα, για την καταγραφή ήχου στα 16 KHz, ο ήχος πρέπει να καταγράφεται ακριβώς 16.000 φορές το δευτερόλεπτο, με ίσα διαστήματα ανάμεσα σε κάθε δείγμα. Αντί να χρησιμοποιήσετε τον κώδικά σας για να το κάνετε αυτό, μπορείτε να χρησιμοποιήσετε τον ελεγκτή άμεσης πρόσβασης στη μνήμη (DMAC). Πρόκειται για ένα κύκλωμα που μπορεί να καταγράφει ένα σήμα από κάποια πηγή και να το γράφει στη μνήμη, χωρίς να διακόπτει τον κώδικα που εκτελείται στον επεξεργαστή.

✅ Διαβάστε περισσότερα για το DMA στη [σελίδα της Wikipedia για την άμεση πρόσβαση στη μνήμη](https://wikipedia.org/wiki/Direct_memory_access).

![Ο ήχος από το μικρόφωνο περνά στον ADC και έπειτα στον DMAC. Αυτός γράφει σε ένα buffer. Όταν γεμίσει το buffer, γίνεται επεξεργασία του και ο DMAC γράφει σε ένα δεύτερο buffer](../../../../../translated_images/el/dmac-adc-buffers.4509aee49145c90b.webp)

Ο DMAC μπορεί να καταγράφει ήχο από τον ADC σε σταθερά χρονικά διαστήματα, για παράδειγμα 16.000 φορές το δευτερόλεπτο για ήχο 16 KHz. Μπορεί να γράψει αυτά τα δεδομένα σε ένα buffer μνήμης που έχει δεσμευτεί εκ των προτέρων και, όταν αυτό γεμίσει, να το διαθέσει στον κώδικά σας για επεξεργασία. Η χρήση αυτής της μνήμης μπορεί να καθυστερήσει την καταγραφή ήχου, αλλά μπορείτε να ρυθμίσετε πολλά buffer. Ο DMAC γράφει στο buffer 1 και, όταν αυτό γεμίσει, ειδοποιεί τον κώδικά σας να επεξεργαστεί το buffer 1, ενώ ο DMAC γράφει στο buffer 2. Όταν γεμίσει το buffer 2, ειδοποιεί τον κώδικά σας και επιστρέφει στην εγγραφή στο buffer 1. Έτσι, εφόσον επεξεργάζεστε κάθε buffer σε λιγότερο χρόνο από όσο χρειάζεται για να γεμίσει ένα buffer, δεν θα χάσετε δεδομένα.

Όταν ολοκληρωθεί η καταγραφή κάθε buffer, μπορεί να γραφτεί στη μνήμη flash. Η εγγραφή στη μνήμη flash πρέπει να γίνεται σε καθορισμένες διευθύνσεις, προσδιορίζοντας τη θέση και το μέγεθος εγγραφής, παρόμοια με την ενημέρωση ενός πίνακα byte στη μνήμη. Η μνήμη flash έχει συγκεκριμένη κοκκομετρία, πράγμα που σημαίνει ότι οι λειτουργίες διαγραφής και εγγραφής βασίζονται όχι μόνο σε σταθερό μέγεθος, αλλά και στην ευθυγράμμιση με αυτό το μέγεθος. Για παράδειγμα, αν η κοκκομετρία είναι 4096 byte και ζητήσετε διαγραφή στη διεύθυνση 4200, ενδέχεται να διαγραφούν όλα τα δεδομένα από τη διεύθυνση 4096 έως τη διεύθυνση 8192. Αυτό σημαίνει ότι όταν γράφετε τα δεδομένα ήχου στη μνήμη flash, πρέπει να τα χωρίζετε σε τμήματα του σωστού μεγέθους.

### Εργασία - διαμόρφωση της μνήμης flash

1. Δημιουργήστε ένα εντελώς νέο έργο Wio Terminal με το PlatformIO. Ονομάστε αυτό το έργο `smart-timer`. Προσθέστε κώδικα στη `setup` συνάρτηση για να διαμορφώσετε τη σειριακή θύρα.

1. Προσθέστε τις ακόλουθες εξαρτήσεις βιβλιοθήκης στο `platformio.ini` αρχείο, ώστε να αποκτήσετε πρόσβαση στη μνήμη flash:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Ανοίξτε το `main.cpp` αρχείο και προσθέστε στην αρχή του την ακόλουθη οδηγία include για τη βιβλιοθήκη μνήμης flash:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 Το SFUD σημαίνει Serial Flash Universal Driver και είναι μια βιβλιοθήκη σχεδιασμένη να λειτουργεί με όλα τα τσιπ μνήμης flash

1. Στη `setup` συνάρτηση, προσθέστε τον ακόλουθο κώδικα για να ρυθμίσετε τη βιβλιοθήκη αποθήκευσης flash:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Αυτός εκτελεί επαναληπτικά τη διαδικασία μέχρι να αρχικοποιηθεί η βιβλιοθήκη SFUD και, στη συνέχεια, ενεργοποιεί τις γρήγορες αναγνώσεις. Η ενσωματωμένη μνήμη flash είναι προσβάσιμη μέσω μιας σειριακής περιφερειακής διεπαφής με ουρά (QSPI), ενός τύπου ελεγκτή SPI που επιτρέπει συνεχή πρόσβαση μέσω μιας ουράς, με ελάχιστη χρήση του επεξεργαστή. Έτσι, η ανάγνωση και η εγγραφή στη μνήμη flash γίνονται ταχύτερα.

1. Δημιουργήστε ένα νέο αρχείο στον φάκελο `src` με όνομα `flash_writer.h`.

1. Προσθέστε τα ακόλουθα στην αρχή αυτού του αρχείου:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Αυτό περιλαμβάνει ορισμένα απαραίτητα αρχεία κεφαλίδων, μεταξύ των οποίων και το αρχείο κεφαλίδας της βιβλιοθήκης SFUD για την επικοινωνία με τη μνήμη flash

1. Ορίστε μια κλάση σε αυτό το νέο αρχείο κεφαλίδας με όνομα `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. Στην ενότητα `private` προσθέστε τον ακόλουθο κώδικα:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Αυτό ορίζει ορισμένα πεδία για το buffer που θα χρησιμοποιηθεί για την προσωρινή αποθήκευση δεδομένων πριν από την εγγραφή τους στη μνήμη flash. Υπάρχει ένας πίνακας byte, `_sfudBuffer`, στον οποίο γράφονται τα δεδομένα· όταν γεμίσει, τα δεδομένα γράφονται στη μνήμη flash. Το πεδίο `_sfudBufferPos` αποθηκεύει την τρέχουσα θέση εγγραφής σε αυτό το buffer, ενώ το `_sfudBufferWritePos` αποθηκεύει τη θέση στη μνήμη flash όπου θα γίνει η εγγραφή. `_flash` είναι ένας δείκτης προς τη μνήμη flash στην οποία θα γίνει η εγγραφή — ορισμένοι μικροελεγκτές διαθέτουν πολλά τσιπ μνήμης flash.

1. Προσθέστε την ακόλουθη μέθοδο στην ενότητα `public` για να αρχικοποιήσετε αυτήν την κλάση:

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

    Αυτό ρυθμίζει τη μνήμη flash του Wio Terminal στην οποία θα γίνεται η εγγραφή και διαμορφώνει τα buffer με βάση το μέγεθος κοκκομετρίας της μνήμης flash. Πρόκειται για μια μέθοδο `init` και όχι για κατασκευαστή, καθώς πρέπει να κληθεί αφού έχει ρυθμιστεί η μνήμη flash στη `setup` συνάρτηση.

1. Προσθέστε τον ακόλουθο κώδικα στην ενότητα `public` :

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

    Αυτός ο κώδικας ορίζει μεθόδους για την εγγραφή byte στο σύστημα αποθήκευσης flash. Λειτουργεί γράφοντας σε ένα buffer στη μνήμη, το οποίο έχει το σωστό μέγεθος για τη μνήμη flash· όταν γεμίσει, γράφεται στη μνήμη flash, διαγράφοντας τυχόν υπάρχοντα δεδομένα σε εκείνη τη θέση. Υπάρχει επίσης μια `flushSfudBuffer` για την εγγραφή ενός buffer που δεν έχει γεμίσει, καθώς τα δεδομένα που καταγράφονται δεν θα είναι ακριβή πολλαπλάσια του μεγέθους κοκκομετρίας και, επομένως, το τελευταίο τμήμα των δεδομένων πρέπει να γραφτεί.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Εργασία - ρύθμιση της καταγραφής ήχου

1. Δημιουργήστε ένα νέο αρχείο στον φάκελο `src` με όνομα `config.h`.

1. Προσθέστε τα ακόλουθα στην αρχή αυτού του αρχείου:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Αυτός ο κώδικας ορίζει ορισμένες σταθερές για την καταγραφή ήχου.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Δημιουργήστε ένα νέο αρχείο στον φάκελο `src` με όνομα `mic.h`.

1. Προσθέστε τα ακόλουθα στην αρχή αυτού του αρχείου:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Αυτό περιλαμβάνει ορισμένα απαραίτητα αρχεία κεφαλίδων, μεταξύ των οποίων τα αρχεία `config.h` και `FlashWriter` .

1. Προσθέστε τα ακόλουθα για να ορίσετε μια κλάση `Mic` που μπορεί να καταγράφει ήχο από το μικρόφωνο:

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

    Αυτή η κλάση διαθέτει προς το παρόν μόνο μερικά πεδία για να παρακολουθεί αν έχει ξεκινήσει η εγγραφή και αν μια εγγραφή είναι έτοιμη για χρήση. Όταν ρυθμιστεί ο DMAC, γράφει συνεχώς σε buffer μνήμης, επομένως η σημαία `_isRecording` καθορίζει αν αυτά πρέπει να υποβληθούν σε επεξεργασία ή να αγνοηθούν. Η σημαία `_isRecordingReady` θα οριστεί όταν καταγραφούν τα απαιτούμενα 4 δευτερόλεπτα ήχου. Το πεδίο `_writer` χρησιμοποιείται για την αποθήκευση των δεδομένων ήχου στη μνήμη flash.

    A global variable is then declared for an instance of the `Mic` class.

1. Προσθέστε τον ακόλουθο κώδικα στην ενότητα `private` της κλάσης `Mic` :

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

    Αυτός ο κώδικας ορίζει μια μέθοδο `configureDmaAdc` που διαμορφώνει τον DMAC, συνδέοντάς τον με τον ADC και ρυθμίζοντάς τον ώστε να γεμίζει δύο εναλλασσόμενα buffer, `_adc_buf_0` και `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Παρακάτω, προσθέστε τον ακόλουθο κώδικα:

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

    Αυτός ο κώδικας ορίζει την κεφαλίδα WAV ως μια δομή που καταλαμβάνει 44 byte μνήμης. Καταγράφει σε αυτήν λεπτομέρειες για τον ρυθμό, το μέγεθος και τον αριθμό καναλιών του αρχείου ήχου. Στη συνέχεια, αυτή η κεφαλίδα γράφεται στη μνήμη flash

1. Κάτω από αυτόν τον κώδικα, προσθέστε τα ακόλουθα για να δηλώσετε μια μέθοδο που θα καλείται όταν τα buffer ήχου είναι έτοιμα για επεξεργασία:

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

    Τα buffer ήχου είναι πίνακες ακέραιων αριθμών 16-bit που περιέχουν τον ήχο από τον ADC. Ο ADC επιστρέφει μη προσημασμένες τιμές 12-bit (0-1023), επομένως αυτές πρέπει να μετατραπούν σε προσημασμένες τιμές 16-bit και, έπειτα, σε 2 byte για να αποθηκευτούν ως ακατέργαστα δυαδικά δεδομένα.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. Στην ενότητα `public` της κλάσης `Mic` , προσθέστε τον ακόλουθο κώδικα:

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

    Αυτός ο κώδικας θα καλείται από τον DMAC για να ενημερώνει τον κώδικά σας ότι πρέπει να επεξεργαστεί τα buffer. Ελέγχει αν υπάρχουν δεδομένα προς επεξεργασία και καλεί τη μέθοδο `audioCallback` με το αντίστοιχο buffer.

1. Εκτός της κλάσης, μετά τη δήλωση `Mic mic;` , προσθέστε τον ακόλουθο κώδικα:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    Η `DMAC_1_Handler` θα καλείται από τον DMAC όταν τα buffer είναι έτοιμα για επεξεργασία. Αυτή η συνάρτηση εντοπίζεται με βάση το όνομά της, επομένως αρκεί να υπάρχει για να κληθεί.

1. Προσθέστε τις ακόλουθες δύο μεθόδους στην ενότητα `public` της κλάσης `Mic` :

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

    Η μέθοδος `init` περιέχει κώδικα για την αρχικοποίηση της κλάσης `Mic` . Αυτή η μέθοδος ορίζει τη σωστή τάση για την ακίδα Mic, ρυθμίζει τον εγγραφέα στη μνήμη flash, γράφει την κεφαλίδα του αρχείου WAV και διαμορφώνει τον DMAC. Η μέθοδος `reset` επαναφέρει τη μνήμη flash και ξαναγράφει την κεφαλίδα μετά την καταγραφή και τη χρήση του ήχου.

### Εργασία - καταγραφή ήχου

1. Στο αρχείο `main.cpp` , προσθέστε μια οδηγία include για το αρχείο κεφαλίδας `mic.h` :

    ```cpp
    #include "mic.h"
    ```

1. Στη συνάρτηση `setup` , αρχικοποιήστε το κουμπί C. Η καταγραφή ήχου θα ξεκινά όταν πατηθεί αυτό το κουμπί και θα συνεχίζεται για 4 δευτερόλεπτα:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Από κάτω, αρχικοποιήστε το μικρόφωνο και, στη συνέχεια, εκτυπώστε στην κονσόλα ότι ο ήχος είναι έτοιμος για καταγραφή:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Πάνω από τη συνάρτηση `loop` , ορίστε μια συνάρτηση για την επεξεργασία του καταγεγραμμένου ήχου. Προς το παρόν δεν κάνει τίποτα, αλλά αργότερα σε αυτό το μάθημα θα στείλει την ομιλία για μετατροπή σε κείμενο:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Προσθέστε τα ακόλουθα στη συνάρτηση `loop` :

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

    Αυτός ο κώδικας ελέγχει το κουμπί C και, αν πατηθεί ενώ δεν έχει ξεκινήσει η εγγραφή, τότε το πεδίο `_isRecording` της κλάσης `Mic` ορίζεται σε true. Αυτό θα κάνει τη μέθοδο `audioCallback` της κλάσης `Mic` να αποθηκεύει ήχο μέχρι να καταγραφούν 4 δευτερόλεπτα. Μόλις καταγραφούν 4 δευτερόλεπτα ήχου, το πεδίο `_isRecording` ορίζεται σε false και το πεδίο `_isRecordingReady` ορίζεται σε true. Στη συνέχεια, αυτό ελέγχεται στη συνάρτηση `loop` και, όταν είναι true, καλείται η συνάρτηση `processAudio` και έπειτα γίνεται επαναφορά της κλάσης μικροφώνου.

1. Μεταγλωττίστε αυτόν τον κώδικα, ανεβάστε τον στο Wio Terminal και δοκιμάστε τον μέσω της σειριακής οθόνης. Πατήστε το κουμπί C (αυτό που βρίσκεται στην αριστερή πλευρά, πιο κοντά στον διακόπτη λειτουργίας)και μιλήστε. Θα καταγραφούν 4 δευτερόλεπτα ήχου.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> Μπορείτε να βρείτε αυτόν τον κώδικα στον [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) φάκελο.

Το πρόγραμμα ηχογράφησης ήχου σας ήταν επιτυχημένο!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->