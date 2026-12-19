# IoT Edge çalıştıran bir sanal makine oluşturma

Azure'da bir sanal makine oluşturabilirsiniz; bu, buluttaki bir bilgisayardır. İstediğiniz şekilde yapılandırabilir ve üzerinde kendi yazılımlarınızı çalıştırabilirsiniz.

> 💁 Sanal makineler hakkında daha fazla bilgiyi şu sayfada bulabilirsiniz: [Wikipedia'daki Virtual Machine sayfası](https://wikipedia.org/wiki/Virtual_machine).

## Görev - IoT Edge sanal makinesi kurma

1. Azure IoT Edge'in önceden yüklü olduğu bir VM oluşturmak için aşağıdaki komutu çalıştırın:

    ```sh
    az deployment group create \
                --resource-group fruit-quality-detector \
                --template-uri https://raw.githubusercontent.com/Azure/iotedge-vm-deploy/1.2.0/edgeDeploy.json \
                --parameters dnsLabelPrefix=<vm_name> \
                --parameters adminUsername=<username> \
                --parameters deviceConnectionString="<connection_string>" \
                --parameters authenticationType=password \
                --parameters adminPasswordOrKey="<password>"
    ```

    Şunu değiştirin: `<vm_name>` bu sanal makine için bir adla. Bu adın küresel olarak benzersiz olması gerekir; bu nedenle `fruit-quality-detector-vm-` sonuna adınızı veya başka bir değeri eklediğiniz benzeri bir ad kullanın.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Görüntü sınıflandırıcısını bu VM'den çağırmak için VM'nin IP adresine veya DNS adına ihtiyacınız olacak. Bunu almak için aşağıdaki komutu çalıştırın:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Şunlardan birinin `PublicIps` alanının ya da `Fqdns` alanının bir kopyasını alın.

1. VM'ler ücretlidir. Yazım sırasında, bir DS1 VM'nin maliyeti yaklaşık $0,06/saat. Maliyetleri düşük tutmak için kullanmadığınız zamanlarda VM'yi kapatmalı, bu projeyi bitirdiğinizde de silmelisiniz.

    VM'nizi her gün belirli bir saatte otomatik olarak kapanacak şekilde yapılandırabilirsiniz. Böylece kapatmayı unutursanız otomatik kapanışa kadar geçen süreden daha fazlası için ücret ödemezsiniz. Bunu ayarlamak için aşağıdaki komutu kullanın:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Şunu değiştirin: `<vm_name>` sanal makinenizin adıyla.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Görüntü sınıflandırıcınız bu uç cihazda çalışacak ve 80 numaralı bağlantı noktasını dinleyecek (standart HTTP bağlantı noktası). Varsayılan olarak sanal makinelerde gelen bağlantı noktaları engellenir; bu nedenle 80 numaralı bağlantı noktasını etkinleştirmeniz gerekir. Bağlantı noktaları ağ güvenlik gruplarında etkinleştirilir. Bu yüzden önce VM'nizin ağ güvenlik grubunun adını bulmanız gerekir. Aşağıdaki komutu kullanarak bulabilirsiniz:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Şu `Name` alanının değerini kopyalayın.

1. Ağ güvenlik grubunda 80 numaralı bağlantı noktasını açan bir kural eklemek için aşağıdaki komutu çalıştırın:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Şunu değiştirin: `<nsg name>` önceki adımdaki ağ güvenlik grubu adıyla.

### Görev - maliyetleri azaltmak için VM'nizi yönetme

1. VM'nizi kullanmadığınız zamanlarda kapatmalısınız. VM'yi kapatmak için aşağıdaki komutu kullanın:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Şunu değiştirin: `<vm_name>` sanal makinenizin adıyla.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. VM'yi yeniden başlatmak için aşağıdaki komutu kullanın:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Şunu değiştirin: `<vm_name>` sanal makinenizin adıyla.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->