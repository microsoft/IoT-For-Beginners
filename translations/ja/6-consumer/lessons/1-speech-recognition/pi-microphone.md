# マイクとスピーカーを設定する - Raspberry Pi

このレッスンでは、Raspberry Piにマイクとスピーカーを追加します。

## ハードウェア

Raspberry Piにはマイクが必要です。

Piにはマイクが内蔵されていないため、外付けマイクを追加する必要があります。いくつか方法があります。

* USBマイク
* USBヘッドセット
* USB一体型スピーカーフォン
* 3.5mmジャック付きUSBオーディオアダプターとマイク
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Raspberry PiではすべてのBluetoothマイクがサポートされているわけではないため、Bluetoothマイクやヘッドセットをお使いの場合、ペアリングや音声の取り込みに問題が生じることがあります。

Raspberry Piには3.5mmヘッドホンジャックが搭載されています。ここにヘッドホン、ヘッドセット、またはスピーカーを接続できます。また、次の方法でスピーカーを追加することもできます。

* モニターまたはテレビ経由のHDMIオーディオ
* USBスピーカー
* USBヘッドセット
* USB一体型スピーカーフォン
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) スピーカーを3.5mmジャックまたはJSTポートに接続

## マイクとスピーカーを接続して設定する

マイクとスピーカーを接続し、設定する必要があります。

### タスク - マイクを接続して設定する

1. 適切な方法でマイクを接続します。たとえば、USBポートのいずれかに接続します。

1. ReSpeaker 2-Mics Pi HATを使用する場合は、GroveベースHATを取り外し、代わりにReSpeaker HATを取り付けます。

    ![ReSpeaker HATを取り付けたRaspberry Pi](../../../../../translated_images/ja/pi-respeaker-hat.f00fabe7dd039a93.webp)

    このレッスンの後半でGroveボタンを使いますが、このHATにはボタンが内蔵されているため、GroveベースHATは必要ありません。

    HATを取り付けたら、ドライバーをインストールする必要があります。次を参照してください。 [Seeedのスタートガイド](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) ドライバーのインストール手順については、こちらを参照してください。

    > ⚠️ 手順では `git` を使ってリポジトリをクローンします。Piに `git` がインストールされていない場合は、次のコマンドを実行してインストールできます。
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Piのターミナルで、またはVS CodeとリモートSSHセッションで接続して、次のコマンドを実行すると、接続されているマイクの情報を確認できます。

    ```sh
    arecord -l
    ```

    接続されているマイクの一覧が表示されます。次のような内容です。

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    マイクが1台だけの場合は、項目も1つだけ表示されます。Linuxではマイクの設定が難しいことがあるため、マイクは1台だけ使い、ほかのマイクはすべて取り外すのが最も簡単です。

    Note down the card number, as you will need this later. In the output above the card number is 1.

### タスク - スピーカーを接続して設定する

1. 適切な方法でスピーカーを接続します。

1. Piのターミナルで、またはVS CodeとリモートSSHセッションで接続して、次のコマンドを実行すると、接続されているスピーカーの情報を確認できます。

    ```sh
    aplay -l
    ```

    接続されているスピーカーの一覧が表示されます。次のような内容です。

    ```output
    pi@raspberrypi:~ $ aplay -l
    **** List of PLAYBACK Hardware Devices ****
    card 0: Headphones [bcm2835 Headphones], device 0: bcm2835 Headphones [bcm2835 Headphones]
      Subdevices: 8/8
      Subdevice #0: subdevice #0
      Subdevice #1: subdevice #1
      Subdevice #2: subdevice #2
      Subdevice #3: subdevice #3
      Subdevice #4: subdevice #4
      Subdevice #5: subdevice #5
      Subdevice #6: subdevice #6
      Subdevice #7: subdevice #7
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    常に `card 0: Headphones` が表示されます。これは内蔵のヘッドホンジャックです。USBスピーカーなど、追加のスピーカーを接続している場合は、それも一覧に表示されます。

1. 内蔵のヘッドホンジャックに接続したスピーカーやヘッドホンではなく、別のスピーカーを使用する場合は、それをデフォルトに設定する必要があります。次のコマンドを実行してください。

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    これにより、設定ファイルが `nano`（ターミナルベースのテキストエディター）で開きます。キーボードの矢印キーを使って下にスクロールし、次の行を見つけます。

    ```output
    defaults.pcm.card 0
    ```

    値を `0` から、 `aplay -l`の実行結果の一覧にある使用したいカードの番号に変更します。たとえば、上記の出力には、次の名前の2つ目のサウンドカードがあります。 `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`（カード番号は1です）。これを使うには、行を次のように変更します。

    ```output
    defaults.pcm.card 1
    ```

    この値を適切なカード番号に設定します。キーボードの矢印キーで番号に移動し、テキストファイルを編集するときと同じように、番号を削除して新しい番号を入力できます。

1. 変更を保存してファイルを閉じるには、 `Ctrl+x`を押します。 `y` を押してファイルを保存し、 `return` を押してファイル名を確定します。

### タスク - マイクとスピーカーをテストする

1. 次のコマンドを実行して、マイクで5秒間録音します。

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    コマンドの実行中に、マイクに向かって話したり、歌ったり、ビートボックスをしたり、楽器を演奏したり、お好きな方法で音を出してください。

1. 5秒後に録音が停止します。次のコマンドを実行して、音声を再生します。

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    録音した音声がスピーカーから再生されます。必要に応じて、スピーカーの音量を調整してください。

1. 内蔵マイクポートの音量を調整したり、マイクのゲインを調整したりするには、 `alsamixer` ユーティリティを使用できます。このユーティリティの詳細については、 [Linuxのalsamixer manページ](https://linux.die.net/man/1/alsamixer)

1. 音声の再生時にエラーが発生する場合は、 `defaults.pcm.card` として設定したカードが、 `alsa.conf` ファイル内で正しいか確認してください。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->