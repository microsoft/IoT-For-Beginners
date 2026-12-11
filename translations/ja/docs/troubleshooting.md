# Raspberry Pi トラブルシューティングガイド

このガイドでは、Raspberry Pi デバイスで IoT プロジェクトを実行する際によく発生する問題の解決方法を紹介します。  
IoT-For-Beginners のカリキュラムに沿って学ぶ初心者向けに作成されていますが、一般的な Pi 開発にも役立ちます。

---

## 1. インストールと依存関係のエラー

### ❗ `ModuleNotFoundError: No module named 'xyz'`
必要な Python モジュールがインストールされていない場合に発生します。

**対処方法:**
```bash
pip3 install <module_name>
```

### ❗ スクリプトの実行時にアクセスが拒否される
GPIO、I2C、またはシステムハードウェアに、昇格した権限なしでアクセスしていることが原因でよく発生します。

**簡単な対処方法:**
```bash
sudo python3 script.py
```

**推奨される対処方法（ (使用を避ける `sudo` 毎回）):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI が動作しない

### ❗ `RuntimeError: No access to GPIO`

ユーザーを GPIO グループに追加します：
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / SPI デバイスが検出されない

1. インターフェースを有効にします：
   ```bash
   sudo raspi-config
   ```
   → <strong>インターフェースオプション</strong>
   
   → **I2C を有効にする** / **SPI を有効にする**
2. I2C デバイスが表示されるか確認します：
   ```bash
   i2cdetect -y 1
   ```

---

## 3. カメラ / ビデオの問題
❗ カメラが検出されない、または起動しない

1. カメラインターフェースを有効にします：
   ```bash
   sudo raspi-config
   ```
   → <strong>インターフェースオプション</strong> → <strong>カメラ</strong> → <strong>有効にする</strong>
2. システムを再起動します：
   ```bash
   sudo reboot
   ```
3. カメラが認識されているか確認します：
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / 接続の問題

| 問題                          | 対処方法                                           |
| -------------------------------- | --------------------------------------------- |
| SSH 接続が拒否される           | `sudo raspi-config → Interface Options → SSH` |
| デバイスがネットワーク上に表示されない    | 次のコマンドで IP アドレスを確認します： `hostname -I`                 |
| Wi-Fi が遅い / 接続が不安定 | 2.4 GHz 帯を優先し、OS を更新します                |
| Pi にヘッドレスでアクセスできない     | 追加します `ssh` ファイルをブートパーティションに              |

---

## 5. パフォーマンスの問題

### ❗ Raspberry Pi の動作が遅い / 動作がもたつく

使用していないアプリケーションを終了する

バックグラウンドサービスを減らす

デスクトップ環境が不要な場合は Lite OS を使用する

電源が十分であることを確認する (5V/3A 以上)

* **CPU を確認する / メモリ使用量:** 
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