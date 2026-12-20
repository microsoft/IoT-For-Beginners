# Raspberry Piトラブルシューティングガイド

このガイドでは、Raspberry PiデバイスでIoTプロジェクトを実行する際によく発生する問題の解決策を紹介します。  
IoT-For-Beginnersのカリキュラムに沿って学ぶ初心者向けですが、一般的なPi開発にも役立ちます。

---

## 1. インストールと依存関係のエラー

### ❗ `ModuleNotFoundError: No module named 'xyz'`
必要なPythonモジュールがインストールされていない場合に発生します。

**対処法:**
```bash
pip3 install <module_name>
```

### ❗ スクリプトの実行時にアクセスが拒否される
多くの場合、昇格された権限なしでGPIO、I2C、またはシステムハードウェアにアクセスしようとすると発生します。

**簡単な解決策:**
```bash
sudo python3 script.py
```

**推奨される解決策 (使用を避けられます `sudo` 毎回):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPIが動作しない

### ❗ `RuntimeError: No access to GPIO`

ユーザーをGPIOグループに追加する：
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / SPIデバイスが検出されない

1. インターフェースを有効にする：
   ```bash
   sudo raspi-config
   ```
   → <strong>インターフェースオプション</strong>
   
   → **I2Cを有効にする** / **SPIを有効にする**
2. I2Cデバイスが表示されるか確認する：
   ```bash
   i2cdetect -y 1
   ```

---

## 3. カメラ / ビデオの問題
❗ カメラが検出されない、または起動しない

1. カメラインターフェースを有効にする：
   ```bash
   sudo raspi-config
   ```
   → <strong>インターフェースオプション</strong> → <strong>カメラ</strong> → <strong>有効にする</strong>
2. システムを再起動する：
   ```bash
   sudo reboot
   ```
3. カメラが認識されているか確認する：
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / 接続の問題

| 問題                          | 対処法                                           |
| -------------------------------- | --------------------------------------------- |
| SSH接続が拒否される           | `sudo raspi-config → Interface Options → SSH` |
| デバイスがネットワーク上に表示されない    | 次のコマンドでIPアドレスを確認する： `hostname -I`                 |
| Wi-Fiが遅い / 接続が不安定 | 2.4 GHz帯を優先し、OSを更新する                |
| Piにヘッドレスでアクセスできない     | 追加する `ssh` ファイルをブートパーティションに              |

---

## 5. パフォーマンスの問題

### ❗ Raspberry Piの動作が遅い / 動作がもたつく

使用していないアプリケーションを終了する

バックグラウンドサービスを減らす

デスクトップが不要な場合はLite OSを使用する

電源が十分に供給されていることを確認する (5V/3A以上)

* **CPU / メモリ使用量を確認する:** 
  ```bash
  top
  htop
  ```
* **ストレージの問題:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->