# Vận chuyển từ trang trại đến nhà máy — dùng IoT để theo dõi việc giao thực phẩm

Nhiều nông dân trồng thực phẩm để bán — họ có thể là nông dân thương mại, bán tất cả những gì mình trồng, hoặc nông dân tự cung tự cấp, bán phần nông sản dư thừa để mua những thứ thiết yếu. Bằng cách nào đó, thực phẩm phải được chuyển từ trang trại đến người tiêu dùng; việc này thường dựa vào vận chuyển số lượng lớn từ trang trại đến các trung tâm hoặc nhà máy chế biến, rồi đến các cửa hàng. Ví dụ, một nông dân trồng cà chua sẽ thu hoạch cà chua, đóng chúng vào thùng, chất thùng lên xe tải rồi giao đến nhà máy chế biến. Sau đó, cà chua sẽ được phân loại và từ đó được chuyển đến người tiêu dùng dưới dạng thực phẩm chế biến, bán lẻ hoặc dùng tại nhà hàng.

IoT có thể hỗ trợ chuỗi cung ứng này bằng cách theo dõi thực phẩm trong quá trình vận chuyển — đảm bảo tài xế đi đúng tuyến, giám sát vị trí phương tiện và nhận cảnh báo khi phương tiện đến nơi để có thể dỡ thực phẩm xuống, sẵn sàng chế biến sớm nhất có thể.

> 🎓 Một *chuỗi cung ứng* là một chuỗi hoạt động để sản xuất và giao một thứ gì đó. Ví dụ, trong nghề trồng cà chua, chuỗi này bao gồm hạt giống, đất, phân bón và nguồn nước, việc trồng cà chua, giao cà chua đến trung tâm tập kết, vận chuyển chúng đến trung tâm địa phương của siêu thị, vận chuyển đến từng siêu thị, bày bán, rồi bán cho người tiêu dùng mang về nhà ăn. Mỗi bước giống như một mắt xích trong chuỗi.

> 🎓 Phần vận chuyển trong chuỗi cung ứng được gọi là *hậu cần*.

Trong 4 bài học này, bạn sẽ tìm hiểu cách áp dụng Internet vạn vật để cải thiện chuỗi cung ứng bằng cách theo dõi thực phẩm khi được chất lên một (phiên bản ảo của) xe tải, được theo dõi khi di chuyển đến đích. Bạn sẽ tìm hiểu về theo dõi GPS, cách lưu trữ và trực quan hóa dữ liệu GPS, cũng như cách nhận cảnh báo khi xe tải đến đích.

> 💁 Các bài học này sẽ sử dụng một số tài nguyên đám mây. Nếu bạn không hoàn thành tất cả bài học trong dự án này, hãy nhớ [Dọn dẹp dự án của bạn](../clean-up.md).

## Chủ đề

1. [Theo dõi vị trí](lessons/1-location-tracking/README.md)
1. [Lưu trữ dữ liệu vị trí](lessons/2-store-location-data/README.md)
1. [Trực quan hóa dữ liệu vị trí](lessons/3-visualize-location-data/README.md)
1. [Hàng rào địa lý](lessons/4-geofences/README.md)

## Ghi công

Tất cả bài học đều được viết bằng ♥️ bởi [Jen Looper](https://github.com/jlooper) và [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->