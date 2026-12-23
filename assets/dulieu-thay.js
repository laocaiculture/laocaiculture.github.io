/* =====================================================================
   KHO DỮ LIỆU THẦY CÔ ĐƯA LÊN — ƯU TIÊN HIỂN THỊ & TÌM KIẾM
   ---------------------------------------------------------------------
   File này chứa toàn bộ tài liệu thầy cô đã đưa lên app (tháng 10/2026):
   - KHO_HOI_DAP_THAY: các bộ câu hỏi – đáp chuẩn (tài liệu mẫu Giáo dục
     địa phương, bộ máy hành chính, di sản & di tích, điều kiện tự nhiên,
     văn hóa người Mông Suối Giàng).
   - DON_VI_XA_PHUONG: 99 xã, phường của tỉnh Lào Cai mới — cách thành lập,
     diện tích, dân số, địa bàn giáp ranh và lãnh đạo chủ chốt.
   QUY TẮC ƯU TIÊN (theo dặn của thầy): khi học sinh hỏi Già làng, nội dung
   trong file này được tìm thấy và hiện LÊN TRƯỚC; phần nào file này không
   có thì app dùng tiếp kho offline trong dulieu.js như cũ.
   Muốn sửa/thêm: sửa trực tiếp trong file này theo đúng cấu trúc từng mục.
   ===================================================================== */

const KHO_HOI_DAP_THAY = [
 {
  "id": "Mau-01",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Nhân vật lịch sử",
  "diaBan": "Huyện Bảo Yên",
  "q": "Ai là người được phong là An Tây Vương và có công xây dựng thành Nghị Lang (Phố Ràng)?",
  "a": "Vũ Văn Mật (thời các Chúa Bầu).",
  "tim": "Ai là người được phong là An Tây Vương và có công xây dựng thành Nghị Lang (Phố Ràng)? Vũ Văn Mật (thời các Chúa Bầu). Tài liệu mẫu Giáo dục địa phương Nhân vật lịch sử Huyện Bảo Yên"
 },
 {
  "id": "Mau-02",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Nhân vật lịch sử",
  "diaBan": "Toàn tỉnh",
  "q": "Vị Tuần phủ nào đã lãnh đạo nghĩa quân chống Pháp tại Lào Cai cuối thế kỷ XIX?",
  "a": "Tuần phủ Nguyễn Quang Bích.",
  "tim": "Vị Tuần phủ nào đã lãnh đạo nghĩa quân chống Pháp tại Lào Cai cuối thế kỷ XIX? Tuần phủ Nguyễn Quang Bích. Tài liệu mẫu Giáo dục địa phương Nhân vật lịch sử Toàn tỉnh"
 },
 {
  "id": "Mau-03",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Nhân vật lịch sử",
  "diaBan": "Huyện Bắc Hà",
  "q": "Thủ lĩnh nghĩa quân người Mông lãnh đạo cuộc khởi nghĩa chống Pháp (1891-1895) là ai?",
  "a": "Giàng Chẩn Hùng.",
  "tim": "Thủ lĩnh nghĩa quân người Mông lãnh đạo cuộc khởi nghĩa chống Pháp (1891-1895) là ai? Giàng Chẩn Hùng. Tài liệu mẫu Giáo dục địa phương Nhân vật lịch sử Huyện Bắc Hà"
 },
 {
  "id": "Mau-04",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Nhân vật lịch sử",
  "diaBan": "Huyện Bắc Hà",
  "q": "Sau khi Giàng Chẩn Hùng hy sinh, ai là người tiếp nối lãnh đạo nghĩa quân tại căn cứ Lùng Phìn?",
  "a": "Giàng Chẩn Dùng (em trai Giàng Chẩn Hùng).",
  "tim": "Sau khi Giàng Chẩn Hùng hy sinh, ai là người tiếp nối lãnh đạo nghĩa quân tại căn cứ Lùng Phìn? Giàng Chẩn Dùng (em trai Giàng Chẩn Hùng). Tài liệu mẫu Giáo dục địa phương Nhân vật lịch sử Huyện Bắc Hà"
 },
 {
  "id": "Mau-05",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Nhân vật lịch sử",
  "diaBan": "Thành phố Lào Cai",
  "q": "Liệt sĩ nào đã hy sinh anh dũng bằng cách bị giặc ném xuống sông Hồng dưới chân cầu Cốc Lếu năm 1948?",
  "a": "Liệt sĩ Hoàng Sào.",
  "tim": "Liệt sĩ nào đã hy sinh anh dũng bằng cách bị giặc ném xuống sông Hồng dưới chân cầu Cốc Lếu năm 1948? Liệt sĩ Hoàng Sào. Tài liệu mẫu Giáo dục địa phương Nhân vật lịch sử Thành phố Lào Cai"
 },
 {
  "id": "Mau-06",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Nhân vật lịch sử",
  "diaBan": "Huyện Bát Xát",
  "q": "Ai là thủ lĩnh người Hà Nhì lãnh đạo nhân dân đánh chiếm đồn San Cha Chải năm 1903?",
  "a": "Chu Có Coong.",
  "tim": "Ai là thủ lĩnh người Hà Nhì lãnh đạo nhân dân đánh chiếm đồn San Cha Chải năm 1903? Chu Có Coong. Tài liệu mẫu Giáo dục địa phương Nhân vật lịch sử Huyện Bát Xát"
 },
 {
  "id": "Mau-07",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Nhân vật lịch sử",
  "diaBan": "Huyện Si Ma Cai",
  "q": "Ai là người dân tộc Mông tiêu biểu từng giữ chức Chủ tịch Hội đồng Dân tộc của Quốc hội?",
  "a": "Đồng chí Cư Hòa Vần.",
  "tim": "Ai là người dân tộc Mông tiêu biểu từng giữ chức Chủ tịch Hội đồng Dân tộc của Quốc hội? Đồng chí Cư Hòa Vần. Tài liệu mẫu Giáo dục địa phương Nhân vật lịch sử Huyện Si Ma Cai"
 },
 {
  "id": "Mau-08",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Nhân vật lịch sử",
  "diaBan": "Huyện Mường Khương",
  "q": "Nhà báo, chiến sĩ nào đã hy sinh tại mặt trận biên giới Mường Khương năm 1979?",
  "a": "Nhà báo Bùi Nguyên Khiết.",
  "tim": "Nhà báo, chiến sĩ nào đã hy sinh tại mặt trận biên giới Mường Khương năm 1979? Nhà báo Bùi Nguyên Khiết. Tài liệu mẫu Giáo dục địa phương Nhân vật lịch sử Huyện Mường Khương"
 },
 {
  "id": "Mau-09",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Nhân vật lịch sử",
  "diaBan": "Huyện Mường Khương",
  "q": "Anh hùng lực lượng vũ trang nhân dân nào là biểu tượng của tinh thần dũng cảm tại Đồn biên phòng Mường Khương?",
  "a": "Anh hùng Nguyễn Văn Hiền.",
  "tim": "Anh hùng lực lượng vũ trang nhân dân nào là biểu tượng của tinh thần dũng cảm tại Đồn biên phòng Mường Khương? Anh hùng Nguyễn Văn Hiền. Tài liệu mẫu Giáo dục địa phương Nhân vật lịch sử Huyện Mường Khương"
 },
 {
  "id": "Mau-10",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Gương điển hình",
  "diaBan": "Huyện Bát Xát",
  "q": "Người phụ nữ Hà Nhì nào ở xã Nậm Pung được vinh danh vì xóa bỏ hủ tục và phát triển kinh tế?",
  "a": "Chị Cao Xe Mẩy.",
  "tim": "Người phụ nữ Hà Nhì nào ở xã Nậm Pung được vinh danh vì xóa bỏ hủ tục và phát triển kinh tế? Chị Cao Xe Mẩy. Tài liệu mẫu Giáo dục địa phương Gương điển hình Huyện Bát Xát"
 },
 {
  "id": "Mau-11",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Văn hóa - Nghệ thuật",
  "diaBan": "Toàn tỉnh",
  "q": "Nhạc sĩ nào là tác giả của ca khúc nổi tiếng \"Tiếng hát trên đỉnh Hoàng Liên\"?",
  "a": "Nhạc sĩ Ngọc Quang.",
  "tim": "Nhạc sĩ nào là tác giả của ca khúc nổi tiếng \"Tiếng hát trên đỉnh Hoàng Liên\"? Nhạc sĩ Ngọc Quang. Tài liệu mẫu Giáo dục địa phương Văn hóa - Nghệ thuật Toàn tỉnh"
 },
 {
  "id": "Mau-12",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Văn hóa - Nghệ thuật",
  "diaBan": "Toàn tỉnh",
  "q": "Ai là tác giả sáng tác ca khúc \"Sa Pa - nơi gặp gỡ đất trời\"?",
  "a": "Nhạc sĩ Phùng Chiến.",
  "tim": "Ai là tác giả sáng tác ca khúc \"Sa Pa - nơi gặp gỡ đất trời\"? Nhạc sĩ Phùng Chiến. Tài liệu mẫu Giáo dục địa phương Văn hóa - Nghệ thuật Toàn tỉnh"
 },
 {
  "id": "Mau-13",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Nhân vật lịch sử",
  "diaBan": "Huyện Bảo Yên",
  "q": "Hai anh em nhà họ Vũ có công giữ gìn biên ải Lào Cai thời Lê - Mạc thường được gọi là gì?",
  "a": "Các Chúa Bầu (Vũ Văn Uyên và Vũ Văn Mật).",
  "tim": "Hai anh em nhà họ Vũ có công giữ gìn biên ải Lào Cai thời Lê - Mạc thường được gọi là gì? Các Chúa Bầu (Vũ Văn Uyên và Vũ Văn Mật). Tài liệu mẫu Giáo dục địa phương Nhân vật lịch sử Huyện Bảo Yên"
 },
 {
  "id": "Mau-14",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Lịch sử cách mạng",
  "diaBan": "Toàn tỉnh",
  "q": "Người chiến sĩ cách mạng nào đã hy sinh tại nhà tù Lào Cai thời kỳ chống Pháp?",
  "a": "Đồng chí Ngô Minh Loan.",
  "tim": "Người chiến sĩ cách mạng nào đã hy sinh tại nhà tù Lào Cai thời kỳ chống Pháp? Đồng chí Ngô Minh Loan. Tài liệu mẫu Giáo dục địa phương Lịch sử cách mạng Toàn tỉnh"
 },
 {
  "id": "Mau-15",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Gương điển hình",
  "diaBan": "Ngành giáo dục",
  "q": "Ai là người thầy giáo tiêu biểu tận tụy với học sinh vùng cao được nhắc đến trong bài học hướng nghiệp?",
  "a": "Thầy giáo Trần Văn Duy.",
  "tim": "Ai là người thầy giáo tiêu biểu tận tụy với học sinh vùng cao được nhắc đến trong bài học hướng nghiệp? Thầy giáo Trần Văn Duy. Tài liệu mẫu Giáo dục địa phương Gương điển hình Ngành giáo dục"
 },
 {
  "id": "Mau-16",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Nhân vật lịch sử",
  "diaBan": "Huyện Sa Pa",
  "q": "Vị thủ lĩnh người Dao nào đã tham gia lãnh đạo nhân dân Sa Pa chống lại sự chiếm đóng của Pháp năm 1887?",
  "a": "Đặng Phúc Thành.",
  "tim": "Vị thủ lĩnh người Dao nào đã tham gia lãnh đạo nhân dân Sa Pa chống lại sự chiếm đóng của Pháp năm 1887? Đặng Phúc Thành. Tài liệu mẫu Giáo dục địa phương Nhân vật lịch sử Huyện Sa Pa"
 },
 {
  "id": "Mau-17",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Lịch sử dân tộc",
  "diaBan": "Toàn tỉnh",
  "q": "Nhóm nghĩa quân nào đã thực hiện trận đánh chiếm đồn binh Pháp tại Bát Xát năm 1903?",
  "a": "Nghĩa quân người Hà Nhì và người Mông.",
  "tim": "Nhóm nghĩa quân nào đã thực hiện trận đánh chiếm đồn binh Pháp tại Bát Xát năm 1903? Nghĩa quân người Hà Nhì và người Mông. Tài liệu mẫu Giáo dục địa phương Lịch sử dân tộc Toàn tỉnh"
 },
 {
  "id": "Mau-18",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Nhân vật lịch sử",
  "diaBan": "Công nhân",
  "q": "Người lãnh đạo cuộc bãi công của hơn 400 công nhân đường sắt Lào Cai năm 1905 là ai?",
  "a": "(Tài liệu ghi nhận sức mạnh tập thể giai cấp công nhân).",
  "tim": "Người lãnh đạo cuộc bãi công của hơn 400 công nhân đường sắt Lào Cai năm 1905 là ai? (Tài liệu ghi nhận sức mạnh tập thể giai cấp công nhân). Tài liệu mẫu Giáo dục địa phương Nhân vật lịch sử Công nhân"
 },
 {
  "id": "Mau-19",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Gương điển hình",
  "diaBan": "Huyện Si Ma Cai",
  "q": "Người chiến sĩ biên phòng nào hy sinh khi bảo vệ chủ quyền biên giới tại Si Ma Cai tháng 2/1979?",
  "a": "Anh hùng Quách Văn Rạng.",
  "tim": "Người chiến sĩ biên phòng nào hy sinh khi bảo vệ chủ quyền biên giới tại Si Ma Cai tháng 2/1979? Anh hùng Quách Văn Rạng. Tài liệu mẫu Giáo dục địa phương Gương điển hình Huyện Si Ma Cai"
 },
 {
  "id": "Mau-20",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Nhân vật lịch sử",
  "diaBan": "Huyện Văn Bàn",
  "q": "Ai là vị chỉ huy nghĩa quân địa phương phối hợp với quân của Nguyễn Quang Bích tại Văn Bàn?",
  "a": "Nguyễn Văn Giáp (Đề Kiều).",
  "tim": "Ai là vị chỉ huy nghĩa quân địa phương phối hợp với quân của Nguyễn Quang Bích tại Văn Bàn? Nguyễn Văn Giáp (Đề Kiều). Tài liệu mẫu Giáo dục địa phương Nhân vật lịch sử Huyện Văn Bàn"
 },
 {
  "id": "Mau-21",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Lịch sử",
  "diaBan": "Toàn tỉnh",
  "q": "Đạo quan binh III được thành lập vào thời gian nào?",
  "a": "Tháng 11 năm 1899.",
  "tim": "Đạo quan binh III được thành lập vào thời gian nào? Tháng 11 năm 1899. Tài liệu mẫu Giáo dục địa phương Lịch sử Toàn tỉnh"
 },
 {
  "id": "Mau-22",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Lịch sử",
  "diaBan": "Toàn tỉnh",
  "q": "Tuyến đường sắt Hà Nội – Lào Cai được xây dựng vào năm nào?",
  "a": "Năm 1906.",
  "tim": "Tuyến đường sắt Hà Nội – Lào Cai được xây dựng vào năm nào? Năm 1906. Tài liệu mẫu Giáo dục địa phương Lịch sử Toàn tỉnh"
 },
 {
  "id": "Mau-23",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Lịch sử",
  "diaBan": "Thành phố Lào Cai",
  "q": "Trận phục kích nổi tiếng nhất trên sông Hồng chống Pháp năm 1886 diễn ra ở đoạn nào?",
  "a": "Đoạn Bảo Hà – Trái Hút.",
  "tim": "Trận phục kích nổi tiếng nhất trên sông Hồng chống Pháp năm 1886 diễn ra ở đoạn nào? Đoạn Bảo Hà – Trái Hút. Tài liệu mẫu Giáo dục địa phương Lịch sử Thành phố Lào Cai"
 },
 {
  "id": "Mau-24",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Lịch sử",
  "diaBan": "Huyện Bắc Hà",
  "q": "Ai là thủ lĩnh nghĩa quân người Mông ở Bắc Hà chống Pháp giai đoạn 1891 - 1895?",
  "a": "Giàng Chẩn Hùng.",
  "tim": "Ai là thủ lĩnh nghĩa quân người Mông ở Bắc Hà chống Pháp giai đoạn 1891 - 1895? Giàng Chẩn Hùng. Tài liệu mẫu Giáo dục địa phương Lịch sử Huyện Bắc Hà"
 },
 {
  "id": "Mau-25",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Lịch sử",
  "diaBan": "Toàn tỉnh",
  "q": "Tỉnh Lào Cai được chính thức thành lập vào năm nào?",
  "a": "Năm 1907.",
  "tim": "Tỉnh Lào Cai được chính thức thành lập vào năm nào? Năm 1907. Tài liệu mẫu Giáo dục địa phương Lịch sử Toàn tỉnh"
 },
 {
  "id": "Mau-26",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Nhân vật lịch sử",
  "diaBan": "Huyện Bảo Yên",
  "q": "Thành cổ Nghị Lang gắn liền với tên tuổi của vị chúa nào?",
  "a": "Chúa Bầu Vũ Văn Mật.",
  "tim": "Thành cổ Nghị Lang gắn liền với tên tuổi của vị chúa nào? Chúa Bầu Vũ Văn Mật. Tài liệu mẫu Giáo dục địa phương Nhân vật lịch sử Huyện Bảo Yên"
 },
 {
  "id": "Mau-27",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Nhân vật lịch sử",
  "diaBan": "Thành phố Lào Cai",
  "q": "Anh hùng liệt sĩ Hoàng Sào hy sinh vào ngày tháng năm nào?",
  "a": "Ngày 13-12-1948.",
  "tim": "Anh hùng liệt sĩ Hoàng Sào hy sinh vào ngày tháng năm nào? Ngày 13-12-1948. Tài liệu mẫu Giáo dục địa phương Nhân vật lịch sử Thành phố Lào Cai"
 },
 {
  "id": "Mau-28",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Nhân vật lịch sử",
  "diaBan": "Huyện Mường Khương",
  "q": "Nhà báo Bùi Nguyên Khiết hy sinh tại mặt trận nào?",
  "a": "Mặt trận Mường Khương (xã Tả Ngải Chồ).",
  "tim": "Nhà báo Bùi Nguyên Khiết hy sinh tại mặt trận nào? Mặt trận Mường Khương (xã Tả Ngải Chồ). Tài liệu mẫu Giáo dục địa phương Nhân vật lịch sử Huyện Mường Khương"
 },
 {
  "id": "Mau-29",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Văn hóa",
  "diaBan": "Dân tộc Hà Nhì, Giáy, Mông",
  "q": "Lễ hội \"Cúng rừng\" thường được tổ chức tại đâu?",
  "a": "Khu rừng cấm của làng.",
  "tim": "Lễ hội \"Cúng rừng\" thường được tổ chức tại đâu? Khu rừng cấm của làng. Tài liệu mẫu Giáo dục địa phương Văn hóa Dân tộc Hà Nhì, Giáy, Mông"
 },
 {
  "id": "Mau-30",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Văn hóa",
  "diaBan": "Dân tộc Xá Phó",
  "q": "Nghi lễ quan trọng nhất trong Tết Cơm mới của người Xá Phó là gì?",
  "a": "Nghi lễ rước \"hồn lúa\" mới về nhà.",
  "tim": "Nghi lễ quan trọng nhất trong Tết Cơm mới của người Xá Phó là gì? Nghi lễ rước \"hồn lúa\" mới về nhà. Tài liệu mẫu Giáo dục địa phương Văn hóa Dân tộc Xá Phó"
 },
 {
  "id": "Mau-31",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Văn hóa",
  "diaBan": "Dân tộc Dao",
  "q": "Lễ Cấp sắc của người Dao dành cho nam giới từ bao nhiêu tuổi trở lên?",
  "a": "Từ 13 tuổi trở lên.",
  "tim": "Lễ Cấp sắc của người Dao dành cho nam giới từ bao nhiêu tuổi trở lên? Từ 13 tuổi trở lên. Tài liệu mẫu Giáo dục địa phương Văn hóa Dân tộc Dao"
 },
 {
  "id": "Mau-32",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Văn hóa",
  "diaBan": "Dân tộc Mông",
  "q": "Ý nghĩa của tục đeo vòng vía đối với trẻ em người Mông là gì?",
  "a": "Xua đuổi tà ma và giữ vía lại cho con cái.",
  "tim": "Ý nghĩa của tục đeo vòng vía đối với trẻ em người Mông là gì? Xua đuổi tà ma và giữ vía lại cho con cái. Tài liệu mẫu Giáo dục địa phương Văn hóa Dân tộc Mông"
 },
 {
  "id": "Mau-33",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Văn hóa",
  "diaBan": "Toàn tỉnh",
  "q": "Kể tên 2 tập tục lạc hậu cần xóa bỏ tại Lào Cai?",
  "a": "Tảo hôn và hôn nhân cận huyết thống.",
  "tim": "Kể tên 2 tập tục lạc hậu cần xóa bỏ tại Lào Cai? Tảo hôn và hôn nhân cận huyết thống. Tài liệu mẫu Giáo dục địa phương Văn hóa Toàn tỉnh"
 },
 {
  "id": "Mau-34",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Văn hóa",
  "diaBan": "Toàn tỉnh",
  "q": "Tác giả của ca khúc \"Sa Pa, nơi gặp gỡ đất trời\" là ai?",
  "a": "Nhạc sĩ Phùng Chiến.",
  "tim": "Tác giả của ca khúc \"Sa Pa, nơi gặp gỡ đất trời\" là ai? Nhạc sĩ Phùng Chiến. Tài liệu mẫu Giáo dục địa phương Văn hóa Toàn tỉnh"
 },
 {
  "id": "Mau-35",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Địa lý",
  "diaBan": "Dãy Hoàng Liên Sơn",
  "q": "Đỉnh núi cao nhất Việt Nam nằm tại Lào Cai tên là gì?",
  "a": "Đỉnh Phan-xi-păng (cao 3 143 m).",
  "tim": "Đỉnh núi cao nhất Việt Nam nằm tại Lào Cai tên là gì? Đỉnh Phan-xi-păng (cao 3 143 m). Tài liệu mẫu Giáo dục địa phương Địa lý Dãy Hoàng Liên Sơn"
 },
 {
  "id": "Mau-36",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Địa lý",
  "diaBan": "Toàn tỉnh",
  "q": "Lào Cai có bao nhiêu ngành và nhóm dân tộc cùng sinh sống?",
  "a": "25 ngành, nhóm dân tộc.",
  "tim": "Lào Cai có bao nhiêu ngành và nhóm dân tộc cùng sinh sống? 25 ngành, nhóm dân tộc. Tài liệu mẫu Giáo dục địa phương Địa lý Toàn tỉnh"
 },
 {
  "id": "Mau-37",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Địa lý",
  "diaBan": "Huyện Bát Xát",
  "q": "Sông Hồng chảy vào Việt Nam tại xã nào của huyện Bát Xát?",
  "a": "Xã A Mú Sung.",
  "tim": "Sông Hồng chảy vào Việt Nam tại xã nào của huyện Bát Xát? Xã A Mú Sung. Tài liệu mẫu Giáo dục địa phương Địa lý Huyện Bát Xát"
 },
 {
  "id": "Mau-38",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Địa lý",
  "diaBan": "Toàn tỉnh",
  "q": "Khoáng sản nào ở Lào Cai có trữ lượng lớn nhất cả nước?",
  "a": "Apatit.",
  "tim": "Khoáng sản nào ở Lào Cai có trữ lượng lớn nhất cả nước? Apatit. Tài liệu mẫu Giáo dục địa phương Địa lý Toàn tỉnh"
 },
 {
  "id": "Mau-39",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Hướng nghiệp",
  "diaBan": "Thị xã Sa Pa",
  "q": "Bản làng lâu đời của người Mông ở Sa Pa còn giữ nghề chạm bạc là bản nào?",
  "a": "Bản Cát Cát.",
  "tim": "Bản làng lâu đời của người Mông ở Sa Pa còn giữ nghề chạm bạc là bản nào? Bản Cát Cát. Tài liệu mẫu Giáo dục địa phương Hướng nghiệp Thị xã Sa Pa"
 },
 {
  "id": "Mau-40",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Môi trường",
  "diaBan": "Toàn tỉnh",
  "q": "Biểu hiện rõ nhất của biến đổi khí hậu tại Lào Cai là gì?",
  "a": "Nhiệt độ trung bình năm có xu thế tăng.",
  "tim": "Biểu hiện rõ nhất của biến đổi khí hậu tại Lào Cai là gì? Nhiệt độ trung bình năm có xu thế tăng. Tài liệu mẫu Giáo dục địa phương Môi trường Toàn tỉnh"
 },
 {
  "id": "Mau-41",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Nhân vật lịch sử",
  "diaBan": "Toàn tỉnh",
  "q": "Ai là vị thủ lĩnh tiêu biểu của phong trào Cần vương tại Yên Bái cuối thế kỉ XIX?",
  "a": "Tuần phủ Hưng Hóa Nguyễn Quang Bích (1832-1890).",
  "tim": "Ai là vị thủ lĩnh tiêu biểu của phong trào Cần vương tại Yên Bái cuối thế kỉ XIX? Tuần phủ Hưng Hóa Nguyễn Quang Bích (1832-1890). Tài liệu mẫu Giáo dục địa phương Nhân vật lịch sử Toàn tỉnh"
 },
 {
  "id": "Mau-42",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Nhân vật lịch sử",
  "diaBan": "Nghĩa Lộ (Văn Chấn)",
  "q": "Phó tướng nào là trợ thủ đắc lực của Nguyễn Quang Bích, đã qua đời tại căn cứ Nghĩa Lộ năm 1887?",
  "a": "Nguyễn Văn Giáp (1837-1887).",
  "tim": "Phó tướng nào là trợ thủ đắc lực của Nguyễn Quang Bích, đã qua đời tại căn cứ Nghĩa Lộ năm 1887? Nguyễn Văn Giáp (1837-1887). Tài liệu mẫu Giáo dục địa phương Nhân vật lịch sử Nghĩa Lộ (Văn Chấn)"
 },
 {
  "id": "Mau-43",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Lịch sử kháng chiến",
  "diaBan": "Toàn tỉnh",
  "q": "Quân Pháp bắt đầu tấn công vào phòng tuyến Hào Gia – Tuần Quán (TP. Yên Bái) vào thời gian nào?",
  "a": "Tháng 2 năm 1886.",
  "tim": "Quân Pháp bắt đầu tấn công vào phòng tuyến Hào Gia – Tuần Quán (TP. Yên Bái) vào thời gian nào? Tháng 2 năm 1886. Tài liệu mẫu Giáo dục địa phương Lịch sử kháng chiến Toàn tỉnh"
 },
 {
  "id": "Mau-44",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Nhân vật lịch sử",
  "diaBan": "Huyện Văn Chấn (Mù Cang Chải)",
  "q": "Cuộc khởi nghĩa của đồng bào Dao – Mông ở vùng thượng huyện Văn Chấn do ai chỉ huy?",
  "a": "Đặng Phúc Thành và Đào Chính Lục.",
  "tim": "Cuộc khởi nghĩa của đồng bào Dao – Mông ở vùng thượng huyện Văn Chấn do ai chỉ huy? Đặng Phúc Thành và Đào Chính Lục. Tài liệu mẫu Giáo dục địa phương Nhân vật lịch sử Huyện Văn Chấn (Mù Cang Chải)"
 },
 {
  "id": "Mau-45",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Lịch sử kháng chiến",
  "diaBan": "Huyện Lục Yên",
  "q": "Nhân vật nào đã lãnh đạo nghĩa quân tại căn cứ Núi Voi (Lục Yên) thường xuyên tập kích Phố Ràng?",
  "a": "Hoàng Thân Lợi.",
  "tim": "Nhân vật nào đã lãnh đạo nghĩa quân tại căn cứ Núi Voi (Lục Yên) thường xuyên tập kích Phố Ràng? Hoàng Thân Lợi. Tài liệu mẫu Giáo dục địa phương Lịch sử kháng chiến Huyện Lục Yên"
 },
 {
  "id": "Mau-46",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Lịch sử kháng chiến",
  "diaBan": "Huyện Văn Yên",
  "q": "\"Ngũ Vị Tiên Ông\" được thờ tại đền Đông Cuông là những ai?",
  "a": "5 nghĩa sĩ người Tày hy sinh trong khởi nghĩa Giáp Dần 1914.",
  "tim": "\"Ngũ Vị Tiên Ông\" được thờ tại đền Đông Cuông là những ai? 5 nghĩa sĩ người Tày hy sinh trong khởi nghĩa Giáp Dần 1914. Tài liệu mẫu Giáo dục địa phương Lịch sử kháng chiến Huyện Văn Yên"
 },
 {
  "id": "Mau-47",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Lịch sử kháng chiến",
  "diaBan": "Người Dao (Yên Bái)",
  "q": "Cuộc khởi nghĩa Giáp Dần (1914) do vị thủ lĩnh nào chỉ huy chung?",
  "a": "Triệu Kiến Tiên.",
  "tim": "Cuộc khởi nghĩa Giáp Dần (1914) do vị thủ lĩnh nào chỉ huy chung? Triệu Kiến Tiên. Tài liệu mẫu Giáo dục địa phương Lịch sử kháng chiến Người Dao (Yên Bái)"
 },
 {
  "id": "Mau-48",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Văn hóa",
  "diaBan": "Thị xã Nghĩa Lộ",
  "q": "Nghệ thuật Xòe Thái ở Nghĩa Lộ có bao nhiêu điệu xòe cổ?",
  "a": "Gồm 6 điệu xòe cổ: nhôm khăn, đồn hôn, phá xí, khắm khen, om lọm tốp mư và khắm khăn mơi lầu.",
  "tim": "Nghệ thuật Xòe Thái ở Nghĩa Lộ có bao nhiêu điệu xòe cổ? Gồm 6 điệu xòe cổ: nhôm khăn, đồn hôn, phá xí, khắm khen, om lọm tốp mư và khắm khăn mơi lầu. Tài liệu mẫu Giáo dục địa phương Văn hóa Thị xã Nghĩa Lộ"
 },
 {
  "id": "Mau-49",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Văn hóa",
  "diaBan": "Dân tộc Dao Đỏ",
  "q": "Nghi lễ nào bắt buộc nam giới Dao Đỏ phải trải qua để công nhận sự trưởng thành?",
  "a": "Lễ Cấp sắc (hay còn gọi là Lễ thành đinh).",
  "tim": "Nghi lễ nào bắt buộc nam giới Dao Đỏ phải trải qua để công nhận sự trưởng thành? Lễ Cấp sắc (hay còn gọi là Lễ thành đinh). Tài liệu mẫu Giáo dục địa phương Văn hóa Dân tộc Dao Đỏ"
 },
 {
  "id": "Mau-50",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Văn hóa",
  "diaBan": "Dân tộc Khơ Mú",
  "q": "Vũ điệu \"chọc lỗ tra hạt\" trong lễ hội Cầu mùa của người Khơ Mú còn có tên gọi là gì?",
  "a": "Vũ điệu sinh sôi.",
  "tim": "Vũ điệu \"chọc lỗ tra hạt\" trong lễ hội Cầu mùa của người Khơ Mú còn có tên gọi là gì? Vũ điệu sinh sôi. Tài liệu mẫu Giáo dục địa phương Văn hóa Dân tộc Khơ Mú"
 },
 {
  "id": "Mau-51",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Văn hóa",
  "diaBan": "Dân tộc Thái",
  "q": "Điệu xòe nào biểu hiện sự đoàn kết khi các thành viên nắm tay nhau múa vòng tròn quanh đống lửa?",
  "a": "Điệu khắm khen (nắm tay).",
  "tim": "Điệu xòe nào biểu hiện sự đoàn kết khi các thành viên nắm tay nhau múa vòng tròn quanh đống lửa? Điệu khắm khen (nắm tay). Tài liệu mẫu Giáo dục địa phương Văn hóa Dân tộc Thái"
 },
 {
  "id": "Mau-52",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Văn hóa",
  "diaBan": "Dân tộc Cao Lan",
  "q": "Người Cao Lan thường dán loại giấy màu gì lên đồ vật trong ngày Tết để cầu may mắn?",
  "a": "Giấy đỏ.",
  "tim": "Người Cao Lan thường dán loại giấy màu gì lên đồ vật trong ngày Tết để cầu may mắn? Giấy đỏ. Tài liệu mẫu Giáo dục địa phương Văn hóa Dân tộc Cao Lan"
 },
 {
  "id": "Mau-53",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Văn hóa",
  "diaBan": "Dân tộc Tày",
  "q": "Người Tày ở Lục Yên thường có tục lệ gì vào lúc 3 giờ sáng ngày mồng Một Tết?",
  "a": "Tục lấy nước mới đầu nguồn với mong ước tài lộc trôi chảy.",
  "tim": "Người Tày ở Lục Yên thường có tục lệ gì vào lúc 3 giờ sáng ngày mồng Một Tết? Tục lấy nước mới đầu nguồn với mong ước tài lộc trôi chảy. Tài liệu mẫu Giáo dục địa phương Văn hóa Dân tộc Tày"
 },
 {
  "id": "Mau-54",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Địa lý",
  "diaBan": "Huyện Trạm Tấu",
  "q": "Đỉnh núi nào cao nhất tỉnh Yên Bái với độ cao 2 985 m?",
  "a": "Đỉnh Pu Luông (thuộc xã Túc Đán, huyện Trạm Tấu).",
  "tim": "Đỉnh núi nào cao nhất tỉnh Yên Bái với độ cao 2 985 m? Đỉnh Pu Luông (thuộc xã Túc Đán, huyện Trạm Tấu). Tài liệu mẫu Giáo dục địa phương Địa lý Huyện Trạm Tấu"
 },
 {
  "id": "Mau-55",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Địa lý",
  "diaBan": "Thị xã Nghĩa Lộ",
  "q": "Thung lũng nào của Yên Bái được xếp thứ hai về vẻ đẹp trong bốn thung lũng lớn vùng Tây Bắc?",
  "a": "Thung lũng Mường Lò.",
  "tim": "Thung lũng nào của Yên Bái được xếp thứ hai về vẻ đẹp trong bốn thung lũng lớn vùng Tây Bắc? Thung lũng Mường Lò. Tài liệu mẫu Giáo dục địa phương Địa lý Thị xã Nghĩa Lộ"
 },
 {
  "id": "Mau-56",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Địa lý",
  "diaBan": "Huyện Yên Bình",
  "q": "Hồ nhân tạo lớn nhất Việt Nam nằm tại Yên Bái, được mệnh danh là \"Hạ Long trên núi\" tên là gì?",
  "a": "Hồ Thác Bà.",
  "tim": "Hồ nhân tạo lớn nhất Việt Nam nằm tại Yên Bái, được mệnh danh là \"Hạ Long trên núi\" tên là gì? Hồ Thác Bà. Tài liệu mẫu Giáo dục địa phương Địa lý Huyện Yên Bình"
 },
 {
  "id": "Mau-57",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Gương điển hình",
  "diaBan": "Huyện Trấn Yên",
  "q": "Nghệ nhân nào đã có công khôi phục lại \"Múa mới\" của đồng bào Mường ở xã Quy Mông?",
  "a": "Nghệ nhân Hà Thị Hiên.",
  "tim": "Nghệ nhân nào đã có công khôi phục lại \"Múa mới\" của đồng bào Mường ở xã Quy Mông? Nghệ nhân Hà Thị Hiên. Tài liệu mẫu Giáo dục địa phương Gương điển hình Huyện Trấn Yên"
 },
 {
  "id": "Mau-58",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Gương điển hình",
  "diaBan": "Huyện Văn Yên",
  "q": "Người có uy tín nào ở xã Nà Hẩu đã vận động nhân dân phòng chống tảo hôn và xây dựng đời sống mới?",
  "a": "Ông Sùng Nhà Páo.",
  "tim": "Người có uy tín nào ở xã Nà Hẩu đã vận động nhân dân phòng chống tảo hôn và xây dựng đời sống mới? Ông Sùng Nhà Páo. Tài liệu mẫu Giáo dục địa phương Gương điển hình Huyện Văn Yên"
 },
 {
  "id": "Mau-59",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Hướng nghiệp",
  "diaBan": "Huyện Văn Yên",
  "q": "Khu bảo tồn thiên nhiên nào ở Văn Yên nổi tiếng với cây gỗ quý pơ mu và du lịch sinh thái?",
  "a": "Khu bảo tồn thiên nhiên Nà Hẩu.",
  "tim": "Khu bảo tồn thiên nhiên nào ở Văn Yên nổi tiếng với cây gỗ quý pơ mu và du lịch sinh thái? Khu bảo tồn thiên nhiên Nà Hẩu. Tài liệu mẫu Giáo dục địa phương Hướng nghiệp Huyện Văn Yên"
 },
 {
  "id": "Mau-60",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Văn hóa",
  "diaBan": "Dân tộc Thái",
  "q": "Người Thái thường thực hiện nghi thức gì vào chiều 30 Tết để rửa trôi những vất vả của năm cũ?",
  "a": "Nghi thức gội đầu.",
  "tim": "Người Thái thường thực hiện nghi thức gì vào chiều 30 Tết để rửa trôi những vất vả của năm cũ? Nghi thức gội đầu. Tài liệu mẫu Giáo dục địa phương Văn hóa Dân tộc Thái"
 },
 {
  "id": "Mau-61",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Lịch sử",
  "diaBan": "Toàn tỉnh",
  "q": "Đạo quan binh III (lãnh thổ Lào Cai) được thành lập vào thời gian nào?",
  "a": "Tháng 11 năm 1899.",
  "tim": "Đạo quan binh III (lãnh thổ Lào Cai) được thành lập vào thời gian nào? Tháng 11 năm 1899. Tài liệu mẫu Giáo dục địa phương Lịch sử Toàn tỉnh"
 },
 {
  "id": "Mau-62",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Lịch sử",
  "diaBan": "Ngành Đường sắt",
  "q": "Cuộc bãi công của hơn 400 công nhân đường sắt Lào Cai năm 1905 đòi yêu sách gì?",
  "a": "Đòi giảm giờ làm từ 14 giờ xuống còn 10 giờ mỗi ngày.",
  "tim": "Cuộc bãi công của hơn 400 công nhân đường sắt Lào Cai năm 1905 đòi yêu sách gì? Đòi giảm giờ làm từ 14 giờ xuống còn 10 giờ mỗi ngày. Tài liệu mẫu Giáo dục địa phương Lịch sử Ngành Đường sắt"
 },
 {
  "id": "Mau-63",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Văn hóa",
  "diaBan": "Dân tộc Nùng Dín",
  "q": "Nghề thủ công truyền thống nổi tiếng của người Nùng Dín ở Lào Cai là gì?",
  "a": "Nghề dệt vải và làm trang phục thủ công.",
  "tim": "Nghề thủ công truyền thống nổi tiếng của người Nùng Dín ở Lào Cai là gì? Nghề dệt vải và làm trang phục thủ công. Tài liệu mẫu Giáo dục địa phương Văn hóa Dân tộc Nùng Dín"
 },
 {
  "id": "Mau-64",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Văn hóa",
  "diaBan": "Dân tộc Dao",
  "q": "Ý nghĩa lớn nhất của Lễ Cấp sắc trong đời sống tinh thần người Dao là gì?",
  "a": "Giáo dục con người hướng thiện, biết tôn trọng cha mẹ và có trách nhiệm với cộng đồng.",
  "tim": "Ý nghĩa lớn nhất của Lễ Cấp sắc trong đời sống tinh thần người Dao là gì? Giáo dục con người hướng thiện, biết tôn trọng cha mẹ và có trách nhiệm với cộng đồng. Tài liệu mẫu Giáo dục địa phương Văn hóa Dân tộc Dao"
 },
 {
  "id": "Mau-65",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Địa lý",
  "diaBan": "Thị xã Sa Pa",
  "q": "Nhiệt độ trung bình năm tại Sa Pa là bao nhiêu độ C?",
  "a": "Khoảng 15,3∘C.",
  "tim": "Nhiệt độ trung bình năm tại Sa Pa là bao nhiêu độ C? Khoảng 15,3∘C. Tài liệu mẫu Giáo dục địa phương Địa lý Thị xã Sa Pa"
 },
 {
  "id": "Mau-66",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Địa lý",
  "diaBan": "Huyện Bát Xát",
  "q": "Sông Hồng bắt đầu chảy vào lãnh thổ Việt Nam tại địa danh nào của Lào Cai?",
  "a": "Xã A Mú Sung, huyện Bát Xát.",
  "tim": "Sông Hồng bắt đầu chảy vào lãnh thổ Việt Nam tại địa danh nào của Lào Cai? Xã A Mú Sung, huyện Bát Xát. Tài liệu mẫu Giáo dục địa phương Địa lý Huyện Bát Xát"
 },
 {
  "id": "Mau-67",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Chính trị - Xã hội",
  "diaBan": "Toàn tỉnh",
  "q": "Tỉnh Lào Cai xác định năm nào là \"Năm trật tự văn minh đô thị\"?",
  "a": "Năm 2015.",
  "tim": "Tỉnh Lào Cai xác định năm nào là \"Năm trật tự văn minh đô thị\"? Năm 2015. Tài liệu mẫu Giáo dục địa phương Chính trị - Xã hội Toàn tỉnh"
 },
 {
  "id": "Mau-68",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Môi trường",
  "diaBan": "Toàn tỉnh",
  "q": "Hiện tượng thời tiết cực đoan nào thường gây thiệt hại nặng cho chăn nuôi tại Lào Cai vào mùa đông?",
  "a": "Rét đậm, rét hại và băng giá.",
  "tim": "Hiện tượng thời tiết cực đoan nào thường gây thiệt hại nặng cho chăn nuôi tại Lào Cai vào mùa đông? Rét đậm, rét hại và băng giá. Tài liệu mẫu Giáo dục địa phương Môi trường Toàn tỉnh"
 },
 {
  "id": "Mau-69",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Hướng nghiệp",
  "diaBan": "Huyện Văn Bàn",
  "q": "Nghề truyền thống nào ở Văn Bàn đang được phát triển gắn với du lịch cộng đồng?",
  "a": "Nghề thêu dệt trang phục truyền thống của người Dao, người Tày.",
  "tim": "Nghề truyền thống nào ở Văn Bàn đang được phát triển gắn với du lịch cộng đồng? Nghề thêu dệt trang phục truyền thống của người Dao, người Tày. Tài liệu mẫu Giáo dục địa phương Hướng nghiệp Huyện Văn Bàn"
 },
 {
  "id": "Mau-70",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Nhân vật",
  "diaBan": "Huyện Mường Khương",
  "q": "Nhà báo Bùi Nguyên Khiết đã hy sinh khi đang làm nhiệm vụ tại đâu?",
  "a": "Tại mặt trận biên giới Mường Khương (tháng 2/1979).",
  "tim": "Nhà báo Bùi Nguyên Khiết đã hy sinh khi đang làm nhiệm vụ tại đâu? Tại mặt trận biên giới Mường Khương (tháng 2/1979). Tài liệu mẫu Giáo dục địa phương Nhân vật Huyện Mường Khương"
 },
 {
  "id": "Mau-71",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Lịch sử",
  "diaBan": "Huyện Văn Yên",
  "q": "Cuộc khởi nghĩa Giáp Dần (1914) ở Yên Bái nổ ra vào ngày tháng năm nào?",
  "a": "Sáng ngày 21 tháng 10 năm 1914.",
  "tim": "Cuộc khởi nghĩa Giáp Dần (1914) ở Yên Bái nổ ra vào ngày tháng năm nào? Sáng ngày 21 tháng 10 năm 1914. Tài liệu mẫu Giáo dục địa phương Lịch sử Huyện Văn Yên"
 },
 {
  "id": "Mau-72",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Lịch sử",
  "diaBan": "Huyện Lục Yên",
  "q": "Ai là thủ lĩnh chỉ huy nghĩa quân tại căn cứ Núi Voi (Lục Yên) chống Pháp?",
  "a": "Hoàng Thân Lợi.",
  "tim": "Ai là thủ lĩnh chỉ huy nghĩa quân tại căn cứ Núi Voi (Lục Yên) chống Pháp? Hoàng Thân Lợi. Tài liệu mẫu Giáo dục địa phương Lịch sử Huyện Lục Yên"
 },
 {
  "id": "Mau-73",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Văn hóa",
  "diaBan": "Dân tộc Thái",
  "q": "Nghệ thuật trình diễn dân gian nào của người Thái ở Nghĩa Lộ được công nhận là Di sản cấp quốc gia?",
  "a": "Nghệ thuật Hạn khuống.",
  "tim": "Nghệ thuật trình diễn dân gian nào của người Thái ở Nghĩa Lộ được công nhận là Di sản cấp quốc gia? Nghệ thuật Hạn khuống. Tài liệu mẫu Giáo dục địa phương Văn hóa Dân tộc Thái"
 },
 {
  "id": "Mau-74",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Văn hóa",
  "diaBan": "Dân tộc Khơ Mú",
  "q": "Gậy chọc lỗ tra hạt của người Khơ Mú thường dài khoảng bao nhiêu mét?",
  "a": "Từ 1,8 m đến 2 m.",
  "tim": "Gậy chọc lỗ tra hạt của người Khơ Mú thường dài khoảng bao nhiêu mét? Từ 1,8 m đến 2 m. Tài liệu mẫu Giáo dục địa phương Văn hóa Dân tộc Khơ Mú"
 },
 {
  "id": "Mau-75",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Địa lý",
  "diaBan": "Huyện Trấn Yên",
  "q": "Nơi thấp nhất tỉnh Yên Bái nằm ở xã nào và có độ cao bao nhiêu?",
  "a": "Xã Minh Quân, huyện Trấn Yên (cao 20 m so với mực nước biển).",
  "tim": "Nơi thấp nhất tỉnh Yên Bái nằm ở xã nào và có độ cao bao nhiêu? Xã Minh Quân, huyện Trấn Yên (cao 20 m so với mực nước biển). Tài liệu mẫu Giáo dục địa phương Địa lý Huyện Trấn Yên"
 },
 {
  "id": "Mau-76",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Địa lý",
  "diaBan": "Huyện Yên Bình",
  "q": "Nhà máy thủy điện nào ở Yên Bái là nhà máy thủy điện đầu tiên của Việt Nam?",
  "a": "Nhà máy thủy điện Thác Bà.",
  "tim": "Nhà máy thủy điện nào ở Yên Bái là nhà máy thủy điện đầu tiên của Việt Nam? Nhà máy thủy điện Thác Bà. Tài liệu mẫu Giáo dục địa phương Địa lý Huyện Yên Bình"
 },
 {
  "id": "Mau-77",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Địa lý",
  "diaBan": "Toàn tỉnh",
  "q": "Nhóm đất nào chiếm diện tích lớn nhất (hơn 87%) tại tỉnh Yên Bái?",
  "a": "Nhóm đất xám.",
  "tim": "Nhóm đất nào chiếm diện tích lớn nhất (hơn 87%) tại tỉnh Yên Bái? Nhóm đất xám. Tài liệu mẫu Giáo dục địa phương Địa lý Toàn tỉnh"
 },
 {
  "id": "Mau-78",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Chính trị - Xã hội",
  "diaBan": "Huyện Mù Cang Chải",
  "q": "Mô hình \"Bản hạnh phúc\" đầu tiên được triển khai tại bản nào của huyện Mù Cang Chải?",
  "a": "Bản Trống Là, xã Hồ Bốn.",
  "tim": "Mô hình \"Bản hạnh phúc\" đầu tiên được triển khai tại bản nào của huyện Mù Cang Chải? Bản Trống Là, xã Hồ Bốn. Tài liệu mẫu Giáo dục địa phương Chính trị - Xã hội Huyện Mù Cang Chải"
 },
 {
  "id": "Mau-79",
  "chuDe": "Tài liệu mẫu Giáo dục địa phương",
  "tieu": "Môi trường",
  "diaBan": "Toàn tỉnh",
  "q": "Nhiệt độ trung bình năm của tỉnh Yên Bái đã tăng bao nhiêu trong 60 năm qua?",
  "a": "Tăng khoảng 1,13∘C (giai đoạn 1961 - 2020).",
  "tim": "Nhiệt độ trung bình năm của tỉnh Yên Bái đã tăng bao nhiêu trong 60 năm qua? Tăng khoảng 1,13∘C (giai đoạn 1961 - 2020). Tài liệu mẫu Giáo dục địa phương Môi trường Toàn tỉnh"
 },
 {
  "id": "LC-HC01",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "Chủ tịch UBND tỉnh Lào Cai hiện nay là ai?",
  "a": "Nguyễn Tuấn Anh.",
  "tim": "Chủ tịch UBND tỉnh Lào Cai hiện nay là ai? Nguyễn Tuấn Anh. Chủ tịch UBND Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC02",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "Phó Chủ tịch Thường trực UBND tỉnh Lào Cai là ai?",
  "a": "Nguyễn Thế Phước.",
  "tim": "Phó Chủ tịch Thường trực UBND tỉnh Lào Cai là ai? Nguyễn Thế Phước. Phó Chủ tịch UBND Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC03",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "Nhiệm kỳ của Thường trực UBND tỉnh Lào Cai đang là nhiệm kỳ nào?",
  "a": "2021–2026.",
  "tim": "Nhiệm kỳ của Thường trực UBND tỉnh Lào Cai đang là nhiệm kỳ nào? 2021–2026. Nhiệm kỳ của UBND Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC04",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "Tỉnh Lào Cai sau sắp xếp hành chính có bao nhiêu đơn vị hành chính cấp xã?",
  "a": "99 đơn vị (89 xã, 10 phường).",
  "tim": "Tỉnh Lào Cai sau sắp xếp hành chính có bao nhiêu đơn vị hành chính cấp xã? 99 đơn vị (89 xã, 10 phường). Tỉnh Lào Cai sau sắp chính có Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC05",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "Có bao nhiêu xã không thực hiện sắp xếp trong đợt 2025 và đó là các xã nào?",
  "a": "8 xã: Nậm Xé, Ngũ Chỉ Sơn, Chế Tạo, Lao Chải, Nậm Có, Tà Xi Láng, Cát Thịnh, Phong Dụ Thượng.",
  "tim": "Có bao nhiêu xã không thực hiện sắp xếp trong đợt 2025 và đó là các xã nào? 8 xã: Nậm Xé, Ngũ Chỉ Sơn, Chế Tạo, Lao Chải, Nậm Có, Tà Xi Láng, Cát Thịnh, Phong Dụ Thượng. Có bao nhiêu xã không sắp xếp Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC06",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "Số phường của tỉnh Lào Cai hiện nay là bao nhiêu?",
  "a": "10 phường.",
  "tim": "Số phường của tỉnh Lào Cai hiện nay là bao nhiêu? 10 phường. Số phường của tỉnh Lào nay là Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC07",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "Số xã của tỉnh Lào Cai hiện nay là bao nhiêu?",
  "a": "89 xã.",
  "tim": "Số xã của tỉnh Lào Cai hiện nay là bao nhiêu? 89 xã. Số xã của tỉnh Lào nay là Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC08",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "Thời điểm cập nhật hệ thống chính trị trong tài liệu là khi nào?",
  "a": "Cập nhật hết ngày 19/11/2025.",
  "tim": "Thời điểm cập nhật hệ thống chính trị trong tài liệu là khi nào? Cập nhật hết ngày 19/11/2025. Thời điểm cập UBND Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC09",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "Bộ Chỉ huy Quân sự tỉnh Lào Cai có địa chỉ ở đâu?",
  "a": "Đường Yên Ninh, phường Yên Bái, tỉnh Lào Cai.",
  "tim": "Bộ Chỉ huy Quân sự tỉnh Lào Cai có địa chỉ ở đâu? Đường Yên Ninh, phường Yên Bái, tỉnh Lào Cai. Bộ Chỉ huy UBND Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC10",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "Chỉ huy trưởng Bộ Chỉ huy Quân sự tỉnh Lào Cai là ai?",
  "a": "Đặng Quốc Đồng.",
  "tim": "Chỉ huy trưởng Bộ Chỉ huy Quân sự tỉnh Lào Cai là ai? Đặng Quốc Đồng. Chỉ huy trưởng UBND Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC11",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "Chính ủy Bộ Chỉ huy Quân sự tỉnh Lào Cai là ai?",
  "a": "Nguyễn Đức Cương.",
  "tim": "Chính ủy Bộ Chỉ huy Quân sự tỉnh Lào Cai là ai? Nguyễn Đức Cương. Chính ủy Bộ UBND Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC12",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "Phường Nghĩa Lộ được thành lập từ việc sắp xếp những đơn vị nào?",
  "a": "Từ phường Tân An, phường Pú Trạng, xã Nghĩa An (thị xã Nghĩa Lộ) và xã Nghĩa Sơn (huyện Văn Chấn).",
  "tim": "Phường Nghĩa Lộ được thành lập từ việc sắp xếp những đơn vị nào? Từ phường Tân An, phường Pú Trạng, xã Nghĩa An (thị xã Nghĩa Lộ) và xã Nghĩa Sơn (huyện Văn Chấn). Phường Nghĩa Lộ được thành việc sắp Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC13",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "Diện tích tự nhiên và quy mô dân số phường Nghĩa Lộ sau sắp xếp là bao nhiêu?",
  "a": "29,88 km²; 18.712 người.",
  "tim": "Diện tích tự nhiên và quy mô dân số phường Nghĩa Lộ sau sắp xếp là bao nhiêu? 29,88 km²; 18.712 người. Diện tích tự nhiên và dân số phường Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC14",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "Trụ sở Trung tâm Phục vụ hành chính công phường Nghĩa Lộ ở đâu?",
  "a": "Đường An Hòa, tổ 1, phường Nghĩa Lộ.",
  "tim": "Trụ sở Trung tâm Phục vụ hành chính công phường Nghĩa Lộ ở đâu? Đường An Hòa, tổ 1, phường Nghĩa Lộ. Trụ sở Trung tâm Phục chính công Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC15",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "Phường Trung Tâm được thành lập từ những xã/phường nào?",
  "a": "Từ xã Phù Nham, xã Nghĩa Lợi, xã Nghĩa Lộ và phường Trung Tâm (thị xã Nghĩa Lộ).",
  "tim": "Phường Trung Tâm được thành lập từ những xã/phường nào? Từ xã Phù Nham, xã Nghĩa Lợi, xã Nghĩa Lộ và phường Trung Tâm (thị xã Nghĩa Lộ). Phường Trung Tâm được thành những xã Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC16",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "Diện tích và dân số phường Trung Tâm sau sắp xếp là bao nhiêu?",
  "a": "43,15 km²; 26.888 người.",
  "tim": "Diện tích và dân số phường Trung Tâm sau sắp xếp là bao nhiêu? 43,15 km²; 26.888 người. Diện tích và dân số Tâm sau Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC17",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "Bí thư Đảng ủy phường Trung Tâm là ai?",
  "a": "Đỗ Thị Thanh Nga.",
  "tim": "Bí thư Đảng ủy phường Trung Tâm là ai? Đỗ Thị Thanh Nga. Bí thư Đảng Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC18",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "Trụ sở HĐND-UBND phường Trung Tâm đặt ở đâu?",
  "a": "Tổ 11, phường Trung Tâm.",
  "tim": "Trụ sở HĐND-UBND phường Trung Tâm đặt ở đâu? Tổ 11, phường Trung Tâm. Trụ sở HĐND-UBND phường Trung đặt ở Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC19",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "UBND tỉnh Lào Cai nhiệm kỳ hiện nay là nhiệm kỳ nào?",
  "a": "Nhiệm kỳ 2021–2026.",
  "tim": "UBND tỉnh Lào Cai nhiệm kỳ hiện nay là nhiệm kỳ nào? UBND Lào Cai nhiệm kỳ mấy?; UBND tỉnh Lào Cai đang trong nhiệm kỳ nào? Nhiệm kỳ 2021–2026. UBND tỉnh Lào UBND Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC20",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "Thường trực UBND tỉnh Lào Cai gồm những chức danh nào?",
  "a": "Gồm Chủ tịch UBND tỉnh và các Phó Chủ tịch UBND tỉnh (trong đó có Phó Chủ tịch Thường trực).",
  "tim": "Thường trực UBND tỉnh Lào Cai gồm những chức danh nào? Thường trực UBND tỉnh có những ai?; UBND tỉnh có các chức danh lãnh đạo nào? Gồm Chủ tịch UBND tỉnh và các Phó Chủ tịch UBND tỉnh (trong đó có Phó Chủ tịch Thường trực). Thường trực UBND Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC21",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "UBND tỉnh Lào Cai có bao nhiêu Phó Chủ tịch?",
  "a": "Có 4 Phó Chủ tịch, gồm 1 Phó Chủ tịch Thường trực và 3 Phó Chủ tịch.",
  "tim": "UBND tỉnh Lào Cai có bao nhiêu Phó Chủ tịch? Lào Cai có mấy Phó Chủ tịch UBND tỉnh?; Số lượng Phó Chủ tịch UBND Lào Cai là bao nhiêu? Có 4 Phó Chủ tịch, gồm 1 Phó Chủ tịch Thường trực và 3 Phó Chủ tịch. UBND tỉnh Lào Cai có mấy phó chủ tịch Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC22",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "Các Phó Chủ tịch UBND tỉnh Lào Cai hiện nay gồm những ai?",
  "a": "Gồm ông Ngô Hạnh Phúc, bà Vũ Thị Hiền Hạnh, ông Nguyễn Thành Sinh (cùng Phó Chủ tịch Thường trực).",
  "tim": "Các Phó Chủ tịch UBND tỉnh Lào Cai hiện nay gồm những ai? Danh sách Phó Chủ tịch UBND tỉnh Lào Cai?; Những ai là Phó Chủ tịch UBND Lào Cai hiện nay? Gồm ông Ngô Hạnh Phúc, bà Vũ Thị Hiền Hạnh, ông Nguyễn Thành Sinh (cùng Phó Chủ tịch Thường trực). Các Phó Chủ tịch UBND tỉnh Lào Cai chủ tịch ubnd tỉnh Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC23",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "Tổng số thành viên Thường trực UBND tỉnh Lào Cai hiện nay là bao nhiêu người?",
  "a": "5 người (1 Chủ tịch và 4 Phó Chủ tịch).",
  "tim": "Tổng số thành viên Thường trực UBND tỉnh Lào Cai hiện nay là bao nhiêu người? Thường trực UBND tỉnh Lào Cai có mấy người?; Số thành viên Thường trực UBND Lào Cai là bao nhiêu? 5 người (1 Chủ tịch và 4 Phó Chủ tịch). Tổng số thành viên Thường trực UBND tỉnh Lào Cai hiện tỉnh lào cai có Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC24",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "Chức danh “Phó Chủ tịch Thường trực UBND tỉnh” có ý nghĩa gì?",
  "a": "Là Phó Chủ tịch điều phối công việc thường xuyên, thay mặt Chủ tịch khi được ủy quyền để bảo đảm điều hành liên tục.",
  "tim": "Chức danh “Phó Chủ tịch Thường trực UBND tỉnh” có ý nghĩa gì? Phó Chủ tịch thường trực khác gì các Phó Chủ tịch khác?; Vai trò Phó Chủ tịch thường trực là gì? Là Phó Chủ tịch điều phối công việc thường xuyên, thay mặt Chủ tịch khi được ủy quyền để bảo đảm điều hành liên tục. Chức danh “Phó UBND Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC25",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "UBND tỉnh là cơ quan hành chính nhà nước ở cấp nào?",
  "a": "Là cơ quan hành chính nhà nước cấp tỉnh, quản lý và điều hành toàn diện địa phương.",
  "tim": "UBND tỉnh là cơ quan hành chính nhà nước ở cấp nào? UBND tỉnh thuộc cấp hành chính nào?; UBND Lào Cai là cơ quan cấp gì? Là cơ quan hành chính nhà nước cấp tỉnh, quản lý và điều hành toàn diện địa phương. UBND tỉnh là UBND Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC26",
  "chuDe": "Bộ máy hành chính tỉnh Lào Cai",
  "tieu": "",
  "diaBan": "UBND tỉnh – Chức danh",
  "q": "UBND tỉnh chịu trách nhiệm trước cơ quan nào?",
  "a": "Trước HĐND tỉnh và cơ quan hành chính nhà nước cấp trên.",
  "tim": "UBND tỉnh chịu trách nhiệm trước cơ quan nào? UBND tỉnh báo cáo và chịu trách nhiệm với ai?; UBND Lào Cai chịu trách nhiệm trước cơ quan nào? Trước HĐND tỉnh và cơ quan hành chính nhà nước cấp trên. UBND tỉnh chịu trách cáo và chịu trách Bộ máy hành chính tỉnh Lào Cai UBND tỉnh – Chức danh"
 },
 {
  "id": "LC-HC27",
  "chuDe": "Hành chính",
  "tieu": "",
  "diaBan": "Thường trực UBND",
  "q": "Thủ tướng Chính phủ ký văn bản phê chuẩn Chủ tịch UBND tỉnh Lào Cai vào ngày nào?",
  "a": "Ngày 18/11/2025 (Văn bản số 2526/QĐ-TTG).",
  "tim": "Thủ tướng Chính phủ ký văn bản phê chuẩn Chủ tịch UBND tỉnh Lào Cai vào ngày nào? Ngày 18/11/2025 (Văn bản số 2526/QĐ-TTG). Hành chính Thường trực UBND"
 },
 {
  "id": "LC-HC28",
  "chuDe": "Hành chính",
  "tieu": "",
  "diaBan": "Chức danh",
  "q": "Ông Nguyễn Tuấn Anh có trình độ chuyên môn cao nhất là gì?",
  "a": "Trình độ chuyên môn của ông là Tiến sỹ Kinh tế.",
  "tim": "Ông Nguyễn Tuấn Anh có trình độ chuyên môn cao nhất là gì? Trình độ chuyên môn của ông là Tiến sỹ Kinh tế. Hành chính Chức danh"
 },
 {
  "id": "LC-HC29",
  "chuDe": "Hành chính",
  "tieu": "",
  "diaBan": "Chủ tịch UBND",
  "q": "Chủ tịch UBND tỉnh Nguyễn Tuấn Anh sinh năm nào?",
  "a": "Ông sinh ngày 12/8/1975.",
  "tim": "Chủ tịch UBND tỉnh Nguyễn Tuấn Anh sinh năm nào? Ông sinh ngày 12/8/1975. Hành chính Chủ tịch UBND"
 },
 {
  "id": "LC-HC30",
  "chuDe": "Hành chính",
  "tieu": "",
  "diaBan": "Thường trực UBND",
  "q": "Trong các thành viên Thường trực UBND, ai là người có ngày sinh cùng ngày 12 tháng 8?",
  "a": "Ông Nguyễn Tuấn Anh (Chủ tịch) và ông Trịnh Xuân Trường (Phó Chủ tịch) cùng sinh ngày 12/8.",
  "tim": "Trong các thành viên Thường trực UBND, ai là người có ngày sinh cùng ngày 12 tháng 8? Ông Nguyễn Tuấn Anh (Chủ tịch) và ông Trịnh Xuân Trường (Phó Chủ tịch) cùng sinh ngày 12/8. Hành chính Thường trực UBND"
 },
 {
  "id": "LC-HC31",
  "chuDe": "Hành chính",
  "tieu": "",
  "diaBan": "Phó Chủ tịch UBND",
  "q": "Ông Nguyễn Trọng Hài là dân tộc gì?",
  "a": "Ông là người dân tộc Kinh.",
  "tim": "Ông Nguyễn Trọng Hài là dân tộc gì? Ông là người dân tộc Kinh. Hành chính Phó Chủ tịch UBND"
 },
 {
  "id": "LC-HC32",
  "chuDe": "Hành chính",
  "tieu": "",
  "diaBan": "Phó Chủ tịch UBND",
  "q": "Ông Hoàng Quốc Khánh là Phó Chủ tịch UBND tỉnh có trình độ chuyên môn gì?",
  "a": "Ông có trình độ Tiến sỹ Kinh tế (giống Chủ tịch).",
  "tim": "Ông Hoàng Quốc Khánh là Phó Chủ tịch UBND tỉnh có trình độ chuyên môn gì? Ông có trình độ Tiến sỹ Kinh tế (giống Chủ tịch). Hành chính Phó Chủ tịch UBND"
 },
 {
  "id": "LC-HC33",
  "chuDe": "Hành chính",
  "tieu": "",
  "diaBan": "Chức danh",
  "q": "Ông Trần Huy Tuấn bị miễn nhiệm chức vụ Chủ tịch UBND tỉnh vào ngày nào?",
  "a": "Ngày 18/11/2025 (Văn bản số 2522/QĐ-TTG).",
  "tim": "Ông Trần Huy Tuấn bị miễn nhiệm chức vụ Chủ tịch UBND tỉnh vào ngày nào? Ngày 18/11/2025 (Văn bản số 2522/QĐ-TTG). Hành chính Chức danh"
 },
 {
  "id": "LC-HC34",
  "chuDe": "Hành chính",
  "tieu": "",
  "diaBan": "Chức danh",
  "q": "Phó Chủ tịch UBND tỉnh Dương Đức Huy có quê quán ở đâu?",
  "a": "Quê quán của ông là xã Vĩnh Thịnh, huyện Vĩnh Tường, tỉnh Vĩnh Phúc.",
  "tim": "Phó Chủ tịch UBND tỉnh Dương Đức Huy có quê quán ở đâu? Quê quán của ông là xã Vĩnh Thịnh, huyện Vĩnh Tường, tỉnh Vĩnh Phúc. Hành chính Chức danh"
 },
 {
  "id": "LC-HC35",
  "chuDe": "Hành chính",
  "tieu": "",
  "diaBan": "Thường trực UBND",
  "q": "Thành viên Thường trực UBND tỉnh nào có ngày vào Đảng sớm nhất?",
  "a": "Ông Nguyễn Trọng Hài có ngày vào Đảng sớm nhất là 28/11/1998.",
  "tim": "Thành viên Thường trực UBND tỉnh nào có ngày vào Đảng sớm nhất? Ông Nguyễn Trọng Hài có ngày vào Đảng sớm nhất là 28/11/1998. Hành chính Thường trực UBND"
 },
 {
  "id": "LC-HC36",
  "chuDe": "Hành chính",
  "tieu": "",
  "diaBan": "Chức danh",
  "q": "Ông Nguyễn Tuấn Anh có quê quán ở phường/quận nào của thành phố Hà Nội?",
  "a": "Quê quán của ông là P. Nhân Chính, Q. Thanh Xuân, thành phố Hà Nội.",
  "tim": "Ông Nguyễn Tuấn Anh có quê quán ở phường/quận nào của thành phố Hà Nội? Quê quán của ông là P. Nhân Chính, Q. Thanh Xuân, thành phố Hà Nội. Hành chính Chức danh"
 },
 {
  "id": "",
  "chuDe": "Hành chính",
  "tieu": "",
  "diaBan": "Bí thư tỉnh ủy",
  "q": "Ai là bí thư tỉnh ủy tỉnh Lào Cai",
  "a": "Ông Trịnh Việt Hùng là bí thư đảng ủy tỉnh Lào Cai",
  "tim": "Ai là bí thư tỉnh ủy tỉnh Lào Cai Ông Trịnh Việt Hùng là bí thư đảng ủy tỉnh Lào Cai Hành chính Bí thư tỉnh ủy"
 },
 {
  "id": "",
  "chuDe": "Hành chính",
  "tieu": "",
  "diaBan": "Phó Bí thư tỉnh ủy",
  "q": "Có bao nhiêu phó bí thư tỉnh ủy ? Đó là những ai",
  "a": "Phó bí thư của tỉnh Lào Cai gồm có 3 đồng chí trong đó có hai đồng chí phó bí thư và một đồng chí phó bí thư thường trực. cụ thể đồng chí Hoàng Giang giữ chức vụ phó bí thư thường trực tỉnh ủy Lào Cai ; đồng chí Nguyễn Tuấn Anh và đồng chí Giàng Thị Dung giữ chức vụ phó bí thư tỉnh ủy",
  "tim": "Có bao nhiêu phó bí thư tỉnh ủy ? Đó là những ai Phó bí thư của tỉnh Lào Cai gồm có 3 đồng chí trong đó có hai đồng chí phó bí thư và một đồng chí phó bí thư thường trực. cụ thể đồng chí Hoàng Giang giữ chức vụ phó bí thư thường trực tỉnh ủy Lào Cai ; đồng chí Nguyễn Tuấn Anh và đồng chí Giàng Thị Dung giữ chức vụ phó bí thư tỉnh ủy Hành chính Phó Bí thư tỉnh ủy"
 },
 {
  "id": "",
  "chuDe": "Hành chính",
  "tieu": "",
  "diaBan": "Phó Chủ tịch UBND",
  "q": "Trong 5 thành viên Thường trực UBND tỉnh, những ai có trình độ chuyên môn Tiến sỹ?",
  "a": "10:17:00",
  "tim": "Trong 5 thành viên Thường trực UBND tỉnh, những ai có trình độ chuyên môn Tiến sỹ? 10:17:00 Hành chính Phó Chủ tịch UBND"
 },
 {
  "id": "",
  "chuDe": "Hành chính",
  "tieu": "",
  "diaBan": "Phó Chủ tịch UBND",
  "q": "Phó Chủ tịch UBND tỉnh Nguyễn Trọng Hài có trình độ chuyên môn là gì (ngoài trình độ chính)?",
  "a": "/-strong",
  "tim": "Phó Chủ tịch UBND tỉnh Nguyễn Trọng Hài có trình độ chuyên môn là gì (ngoài trình độ chính)? /-strong Hành chính Phó Chủ tịch UBND"
 },
 {
  "id": "",
  "chuDe": "Hành chính",
  "tieu": "",
  "diaBan": "Chức danh",
  "q": "Ông Trịnh Xuân Trường (Phó Chủ tịch) có ngày vào Đảng Cộng sản Việt Nam là ngày nào?",
  "a": "/-heart",
  "tim": "Ông Trịnh Xuân Trường (Phó Chủ tịch) có ngày vào Đảng Cộng sản Việt Nam là ngày nào? /-heart Hành chính Chức danh"
 },
 {
  "id": "",
  "chuDe": "Hành chính",
  "tieu": "",
  "diaBan": "Phó Chủ tịch UBND",
  "q": "Phó Chủ tịch UBND tỉnh Dương Đức Huy (dân tộc Tày) có trình độ chuyên môn cao nhất là gì?",
  "a": ":>",
  "tim": "Phó Chủ tịch UBND tỉnh Dương Đức Huy (dân tộc Tày) có trình độ chuyên môn cao nhất là gì? :> Hành chính Phó Chủ tịch UBND"
 },
 {
  "id": "",
  "chuDe": "Hành chính",
  "tieu": "",
  "diaBan": "Lãnh đạo",
  "q": "Các thành viên Thường trực UBND tỉnh Lào Cai được cập nhật thông tin vào ngày tháng năm nào?",
  "a": ":o",
  "tim": "Các thành viên Thường trực UBND tỉnh Lào Cai được cập nhật thông tin vào ngày tháng năm nào? :o Hành chính Lãnh đạo"
 },
 {
  "id": "",
  "chuDe": "Hành chính",
  "tieu": "",
  "diaBan": "Phó Chủ tịch UBND",
  "q": "Trong các Phó Chủ tịch, ai có quê quán thuộc tỉnh Lào Cai?",
  "a": ":-((",
  "tim": "Trong các Phó Chủ tịch, ai có quê quán thuộc tỉnh Lào Cai? :-(( Hành chính Phó Chủ tịch UBND"
 },
 {
  "id": "",
  "chuDe": "Hành chính",
  "tieu": "",
  "diaBan": "Phó Chủ tịch UBND",
  "q": "Phó Chủ tịch Hoàng Quốc Khánh có ngày vào Đảng là ngày nào và thuộc tháng nào?",
  "a": ":-h",
  "tim": "Phó Chủ tịch Hoàng Quốc Khánh có ngày vào Đảng là ngày nào và thuộc tháng nào? :-h Hành chính Phó Chủ tịch UBND"
 },
 {
  "id": "",
  "chuDe": "Hành chính",
  "tieu": "",
  "diaBan": "Chủ tịch UBND",
  "q": "Văn bản nào của Thủ tướng Chính phủ phê chuẩn ông Nguyễn Tuấn Anh làm Chủ tịch UBND tỉnh?",
  "a": "Đã gửi",
  "tim": "Văn bản nào của Thủ tướng Chính phủ phê chuẩn ông Nguyễn Tuấn Anh làm Chủ tịch UBND tỉnh? Đã gửi Hành chính Chủ tịch UBND"
 },
 {
  "id": "",
  "chuDe": "Hành chính",
  "tieu": "",
  "diaBan": "Phó Chủ tịch UBND",
  "q": "Phó Chủ tịch Dương Đức Huy có trình độ Giáo dục phổ thông (GDTX) là bao nhiêu?",
  "a": "Trình độ GDTX của ông là 12/12.",
  "tim": "Phó Chủ tịch Dương Đức Huy có trình độ Giáo dục phổ thông (GDTX) là bao nhiêu? Trình độ GDTX của ông là 12/12. Hành chính Phó Chủ tịch UBND"
 },
 {
  "id": "",
  "chuDe": "Hành chính",
  "tieu": "",
  "diaBan": "Thường trực UBND",
  "q": "Trong danh sách Thường trực UBND, những ai có ngày vào Đảng trong năm 2001?",
  "a": "Có 2 người: Ông Trịnh Xuân Trường (2000) và ông Hoàng Quốc Khánh (2001).",
  "tim": "Trong danh sách Thường trực UBND, những ai có ngày vào Đảng trong năm 2001? Có 2 người: Ông Trịnh Xuân Trường (2000) và ông Hoàng Quốc Khánh (2001). Hành chính Thường trực UBND"
 },
 {
  "id": "",
  "chuDe": "Hành chính cấp xã",
  "tieu": "",
  "diaBan": "Tiểu chủ đề",
  "q": "Xã Sín Chéng mới được sắp xếp có diện tích tự nhiên là bao nhiêu km2?",
  "a": "Xã Sín Chéng có diện tích tự nhiên là 62,29 km2.",
  "tim": "Xã Sín Chéng mới được sắp xếp có diện tích tự nhiên là bao nhiêu km2? Xã Sín Chéng có diện tích tự nhiên là 62,29 km2. Hành chính cấp xã Tiểu chủ đề"
 },
 {
  "id": "",
  "chuDe": "Hành chính cấp xã",
  "tieu": "",
  "diaBan": "Xã Sín Chéng",
  "q": "Lãnh đạo xã Sín Chéng mới, ai là Bí thư Đảng ủy xã?",
  "a": "Đồng chí Lý Xuân Thành là Bí thư Đảng ủy xã Sín Chéng.",
  "tim": "Lãnh đạo xã Sín Chéng mới, ai là Bí thư Đảng ủy xã? Đồng chí Lý Xuân Thành là Bí thư Đảng ủy xã Sín Chéng. Hành chính cấp xã Xã Sín Chéng"
 },
 {
  "id": "",
  "chuDe": "Hành chính cấp xã",
  "tieu": "",
  "diaBan": "Xã Sín Chéng",
  "q": "Trụ sở Đảng ủy xã Sín Chéng mới nằm ở thôn nào?",
  "a": "Nằm ở Thôn Mào Sao Chải, xã Sín Chéng (Trụ sở xã Sín Chéng cũ).",
  "tim": "Trụ sở Đảng ủy xã Sín Chéng mới nằm ở thôn nào? Nằm ở Thôn Mào Sao Chải, xã Sín Chéng (Trụ sở xã Sín Chéng cũ). Hành chính cấp xã Xã Sín Chéng"
 },
 {
  "id": "",
  "chuDe": "Hành chính cấp xã",
  "tieu": "",
  "diaBan": "Xã Sín Chéng",
  "q": "Xã Sín Chéng mới được hình thành từ việc sắp xếp những xã nào?",
  "a": "Xã Sín Chéng được sắp xếp từ toàn bộ diện tích và dân số của xã Sín Chéng và xã Bản Mế cũ.",
  "tim": "Xã Sín Chéng mới được hình thành từ việc sắp xếp những xã nào? Xã Sín Chéng được sắp xếp từ toàn bộ diện tích và dân số của xã Sín Chéng và xã Bản Mế cũ. Hành chính cấp xã Xã Sín Chéng"
 },
 {
  "id": "",
  "chuDe": "Hành chính cấp xã",
  "tieu": "",
  "diaBan": "Xã Sín Chéng",
  "q": "Trụ sở HĐND xã Sín Chéng mới nằm ở thôn nào?",
  "a": "Nằm ở Thôn Na Pá, xã Sín Chéng (Trụ sở xã Bản Mế cũ).",
  "tim": "Trụ sở HĐND xã Sín Chéng mới nằm ở thôn nào? Nằm ở Thôn Na Pá, xã Sín Chéng (Trụ sở xã Bản Mế cũ). Hành chính cấp xã Xã Sín Chéng"
 },
 {
  "id": "",
  "chuDe": "Hành chính cấp xã",
  "tieu": "",
  "diaBan": "Xã Sín Chéng",
  "q": "Xã Si Ma Cai mới được sắp xếp có tổng quy mô dân số là bao nhiêu người?",
  "a": "Quy mô dân số của xã Si Ma Cai là 22.871 người.",
  "tim": "Xã Si Ma Cai mới được sắp xếp có tổng quy mô dân số là bao nhiêu người? Quy mô dân số của xã Si Ma Cai là 22.871 người. Hành chính cấp xã Xã Sín Chéng"
 },
 {
  "id": "",
  "chuDe": "Hành chính cấp xã",
  "tieu": "",
  "diaBan": "Xã Si Ma Cai",
  "q": "Xã Si Ma Cai mới giáp với những xã nào sau khi sắp xếp?",
  "a": "Giáp với xã Sín Chéng, xã Thảo Chư Phìn, xã Nàn Xín và các đơn vị hành chính khác.",
  "tim": "Xã Si Ma Cai mới giáp với những xã nào sau khi sắp xếp? Giáp với xã Sín Chéng, xã Thảo Chư Phìn, xã Nàn Xín và các đơn vị hành chính khác. Hành chính cấp xã Xã Si Ma Cai"
 },
 {
  "id": "",
  "chuDe": "Hành chính cấp xã",
  "tieu": "",
  "diaBan": "Xã Si Ma Cai",
  "q": "Xã Si Ma Cai mới được hình thành từ việc sắp xếp toàn bộ diện tích và dân số của những xã, thị trấn nào?",
  "a": "Xã Si Ma Cai mới sắp xếp từ xã Sán Chải, xã Nàn Sán, xã Cán Cấu, xã Quan Hồ Thẩn và thị trấn Si Ma Cai cũ.",
  "tim": "Xã Si Ma Cai mới được hình thành từ việc sắp xếp toàn bộ diện tích và dân số của những xã, thị trấn nào? Xã Si Ma Cai mới sắp xếp từ xã Sán Chải, xã Nàn Sán, xã Cán Cấu, xã Quan Hồ Thẩn và thị trấn Si Ma Cai cũ. Hành chính cấp xã Xã Si Ma Cai"
 },
 {
  "id": "",
  "chuDe": "Hành chính cấp xã",
  "tieu": "",
  "diaBan": "Xã Si Ma Cai",
  "q": "Xã Si Ma Cai mới có diện tích tự nhiên là bao nhiêu km2?",
  "a": "Diện tích tự nhiên của xã Si Ma Cai là 108,99 km2.",
  "tim": "Xã Si Ma Cai mới có diện tích tự nhiên là bao nhiêu km2? Diện tích tự nhiên của xã Si Ma Cai là 108,99 km2. Hành chính cấp xã Xã Si Ma Cai"
 },
 {
  "id": "",
  "chuDe": "Hành chính cấp xã",
  "tieu": "",
  "diaBan": "Xã Si Ma Cai",
  "q": "Lãnh đạo giữ chức vụ Phó Bí thư Thường trực HĐND-UBND xã Sín Chéng là ai?",
  "a": "Đồng chí Ngô Thị Hà là Phó Bí thư Thường trực.",
  "tim": "Lãnh đạo giữ chức vụ Phó Bí thư Thường trực HĐND-UBND xã Sín Chéng là ai? Đồng chí Ngô Thị Hà là Phó Bí thư Thường trực. Hành chính cấp xã Xã Si Ma Cai"
 },
 {
  "id": "",
  "chuDe": "Hành chính cấp xã",
  "tieu": "",
  "diaBan": "Xã Sín Chéng",
  "q": "Lãnh đạo giữ chức vụ Chủ tịch UBND xã Sín Chéng là ai?",
  "a": "Đồng chí Viên Đình Hiệp là Phó Bí thư, Chủ tịch UBND xã Sín Chéng.",
  "tim": "Lãnh đạo giữ chức vụ Chủ tịch UBND xã Sín Chéng là ai? Đồng chí Viên Đình Hiệp là Phó Bí thư, Chủ tịch UBND xã Sín Chéng. Hành chính cấp xã Xã Sín Chéng"
 },
 {
  "id": "",
  "chuDe": "Hành chính cấp xã",
  "tieu": "",
  "diaBan": "Xã Sín Chéng",
  "q": "Quy mô dân số của xã Sín Chéng mới sau sắp xếp là bao nhiêu người?",
  "a": "Quy mô dân số của Sín Chéng là 13.841 người.",
  "tim": "Quy mô dân số của xã Sín Chéng mới sau sắp xếp là bao nhiêu người? Quy mô dân số của Sín Chéng là 13.841 người. Hành chính cấp xã Xã Sín Chéng"
 },
 {
  "id": "",
  "chuDe": "Hành chính cấp xã",
  "tieu": "",
  "diaBan": "Xã Sín Chéng",
  "q": "Xã Sín Chéng mới giáp ranh với những xã nào?",
  "a": "Giáp xã Pha Long, xã Cao Sơn, xã Si Ma Cai, xã Lùng Phình và xã Bắc Hà.",
  "tim": "Xã Sín Chéng mới giáp ranh với những xã nào? Giáp xã Pha Long, xã Cao Sơn, xã Si Ma Cai, xã Lùng Phình và xã Bắc Hà. Hành chính cấp xã Xã Sín Chéng"
 },
 {
  "id": "",
  "chuDe": "Hành chính cấp xã",
  "tieu": "",
  "diaBan": "Xã Sín Chéng",
  "q": "Trụ sở UBND và Trung tâm Phục vụ hành chính công xã Sín Chéng đều nằm ở thôn nào?",
  "a": "Cả hai đều nằm ở Thôn Mào Sao Chải, xã Sín Chéng (Trụ sở xã Sín Chéng cũ).",
  "tim": "Trụ sở UBND và Trung tâm Phục vụ hành chính công xã Sín Chéng đều nằm ở thôn nào? Cả hai đều nằm ở Thôn Mào Sao Chải, xã Sín Chéng (Trụ sở xã Sín Chéng cũ). Hành chính cấp xã Xã Sín Chéng"
 },
 {
  "id": "",
  "chuDe": "Hành chính cấp xã",
  "tieu": "",
  "diaBan": "Xã Sín Chéng",
  "q": "Xã Si Ma Cai mới sau sắp xếp có quy mô dân số lớn gấp mấy lần (khoảng) xã Sín Chéng mới?",
  "a": "Quy mô dân số xã Si Ma Cai (22.871 người) lớn hơn khoảng 1,65 lần xã Sín Chéng (13.841 người).",
  "tim": "Xã Si Ma Cai mới sau sắp xếp có quy mô dân số lớn gấp mấy lần (khoảng) xã Sín Chéng mới? Quy mô dân số xã Si Ma Cai (22.871 người) lớn hơn khoảng 1,65 lần xã Sín Chéng (13.841 người). Hành chính cấp xã Xã Sín Chéng"
 },
 {
  "id": "",
  "chuDe": "Hành chính cấp xã",
  "tieu": "",
  "diaBan": "Xã Si Ma Cai",
  "q": "Trong số các xã cũ tạo nên xã Si Ma Cai mới, xã/thị trấn nào có diện tích và dân số ít nhất?",
  "a": "Không thể trả lời chính xác, nhưng có thể kể tên các đơn vị cũ: Sán Chải, Nàn Sán, Cán Cấu, Quan Hồ Thẩn và thị trấn Si Ma Cai.",
  "tim": "Trong số các xã cũ tạo nên xã Si Ma Cai mới, xã/thị trấn nào có diện tích và dân số ít nhất? Không thể trả lời chính xác, nhưng có thể kể tên các đơn vị cũ: Sán Chải, Nàn Sán, Cán Cấu, Quan Hồ Thẩn và thị trấn Si Ma Cai. Hành chính cấp xã Xã Si Ma Cai"
 },
 {
  "id": "",
  "chuDe": "Hành chính cấp xã",
  "tieu": "",
  "diaBan": "Xã Si Ma Cai",
  "q": "Người giữ chức vụ Chủ tịch UBND xã Sín Chéng mới cũng là Phó Bí thư của Đảng ủy xã đúng hay sai?",
  "a": "Đúng. Đồng chí Viên Đình Hiệp giữ chức vụ Phó Bí thư, Chủ tịch UBND xã.",
  "tim": "Người giữ chức vụ Chủ tịch UBND xã Sín Chéng mới cũng là Phó Bí thư của Đảng ủy xã đúng hay sai? Đúng. Đồng chí Viên Đình Hiệp giữ chức vụ Phó Bí thư, Chủ tịch UBND xã. Hành chính cấp xã Xã Si Ma Cai"
 },
 {
  "id": "",
  "chuDe": "Hành chính cấp xã",
  "tieu": "",
  "diaBan": "Xã Sín Chéng",
  "q": "Xã Si Ma Cai mới được sắp xếp có giáp với các xã nào của huyện Mường Khương không?",
  "a": "Không thể kết luận chắc chắn, nhưng các xã giáp ranh được liệt kê là Sín Chéng, Thảo Chư Phìn, Nàn Xín.",
  "tim": "Xã Si Ma Cai mới được sắp xếp có giáp với các xã nào của huyện Mường Khương không? Không thể kết luận chắc chắn, nhưng các xã giáp ranh được liệt kê là Sín Chéng, Thảo Chư Phìn, Nàn Xín. Hành chính cấp xã Xã Sín Chéng"
 },
 {
  "id": "",
  "chuDe": "Hành chính cấp xã",
  "tieu": "",
  "diaBan": "Xã Si Ma Cai",
  "q": "Ai là người đồng thời giữ chức vụ Phó Bí thư và Chủ tịch UBND xã Sín Chéng?",
  "a": "Đồng chí Viên Đình Hiệp.",
  "tim": "Ai là người đồng thời giữ chức vụ Phó Bí thư và Chủ tịch UBND xã Sín Chéng? Đồng chí Viên Đình Hiệp. Hành chính cấp xã Xã Si Ma Cai"
 },
 {
  "id": "",
  "chuDe": "Hành chính cấp xã",
  "tieu": "",
  "diaBan": "Xã Sín Chéng",
  "q": "Xã Si Ma Cai mới được sắp xếp có diện tích (108,99 km2) lớn hơn Sín Chéng mới (62,29 km2) khoảng bao nhiêu lần?",
  "a": "Xã Si Ma Cai có diện tích lớn hơn Sín Chéng khoảng 1,75 lần.",
  "tim": "Xã Si Ma Cai mới được sắp xếp có diện tích (108,99 km2) lớn hơn Sín Chéng mới (62,29 km2) khoảng bao nhiêu lần? Xã Si Ma Cai có diện tích lớn hơn Sín Chéng khoảng 1,75 lần. Hành chính cấp xã Xã Sín Chéng"
 },
 {
  "id": "LC-D001",
  "chuDe": "Di sản VHPVT",
  "tieu": "Tổng quan",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Tính đến tháng 6/2025, tỉnh Lào Cai có tổng cộng bao nhiêu Di sản Văn hóa Phi vật thể (DSVHPVT) được ghi danh?",
  "a": "Lào Cai có tổng cộng 60 DSVHPVT được ghi danh, gồm 4 của UNESCO và 56 của Bộ VHTTDL.",
  "tim": "Tính đến tháng 6/2025, tỉnh Lào Cai có tổng cộng bao nhiêu Di sản Văn hóa Phi vật thể (DSVHPVT) được ghi danh? Tổng số di sản được ghi danh ở Lào Cai là bao nhiêu? Lào Cai có tổng cộng 60 DSVHPVT được ghi danh, gồm 4 của UNESCO và 56 của Bộ VHTTDL. Di sản VHPVT Tổng quan Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-D002",
  "chuDe": "Di sản VHPVT",
  "tieu": "UNESCO",
  "diaBan": "Tày - Giáy",
  "q": "Di sản phi vật thể nào của người Tày - Giáy tại Lào Cai đã được UNESCO ghi danh?",
  "a": "Đó là Nghi lễ và trò chơi kéo co của người Tày - Giáy.",
  "tim": "Di sản phi vật thể nào của người Tày - Giáy tại Lào Cai đã được UNESCO ghi danh? Nghi lễ của người Tày - Giáy được UNESCO công nhận là gì? Đó là Nghi lễ và trò chơi kéo co của người Tày - Giáy. Di sản VHPVT UNESCO Tày - Giáy"
 },
 {
  "id": "LC-D003",
  "chuDe": "Di sản VHPVT",
  "tieu": "Lễ hội",
  "diaBan": "Mông Mường Khương",
  "q": "Địa bàn phân bố Di sản Lễ hội Gầu Tào người Mông ở Lào Cai tại thời điểm lập hồ sơ bao gồm những xã nào thuộc huyện Mường Khương?",
  "a": "Xã Pha Long (huyện Mường Khương).",
  "tim": "Địa bàn phân bố Di sản Lễ hội Gầu Tào người Mông ở Lào Cai tại thời điểm lập hồ sơ bao gồm những xã nào thuộc huyện Mường Khương? Gầu Tào người Mông được tổ chức ở những xã nào tại Mường Khương? Xã Pha Long (huyện Mường Khương). Di sản VHPVT Lễ hội Mông Mường Khương"
 },
 {
  "id": "LC-D004",
  "chuDe": "Di sản VHPVT",
  "tieu": "Tín ngưỡng",
  "diaBan": "Dao",
  "q": "Nghi lễ cấp sắc của người Dao tại Lào Cai thuộc loại hình Di sản nào?",
  "a": "Thuộc loại hình Tập quán xã hội và tín ngưỡng.",
  "tim": "Nghi lễ cấp sắc của người Dao tại Lào Cai thuộc loại hình Di sản nào? Nghi lễ cấp sắc của người Dao được xếp loại hình di sản gì? Thuộc loại hình Tập quán xã hội và tín ngưỡng. Di sản VHPVT Tín ngưỡng Dao"
 },
 {
  "id": "LC-D005",
  "chuDe": "Di sản VHPVT",
  "tieu": "Nghề thủ công",
  "diaBan": "Mông Sa Pa",
  "q": "Nghề chạm khắc bạc của người Mông Sa Pa được Bộ VHTTDL đưa vào Danh mục quốc gia vào ngày tháng năm nào?",
  "a": "Ngày 31/10/2013.",
  "tim": "Nghề chạm khắc bạc của người Mông Sa Pa được Bộ VHTTDL đưa vào Danh mục quốc gia vào ngày tháng năm nào? Ngày công nhận nghề chạm khắc bạc Mông Sa Pa là di sản quốc gia? Ngày 31/10/2013. Di sản VHPVT Nghề thủ công Mông Sa Pa"
 },
 {
  "id": "LC-D006",
  "chuDe": "Di sản VHPVT",
  "tieu": "Tín ngưỡng",
  "diaBan": "Tày Văn Bàn",
  "q": "Nghi lễ mo thổ công bản (cúng thổ công bản) của người Tày tại huyện Văn Bàn thuộc loại hình di sản gì?",
  "a": "Thuộc loại hình Tập quán xã hội và tín ngưỡng.",
  "tim": "Nghi lễ mo thổ công bản (cúng thổ công bản) của người Tày tại huyện Văn Bàn thuộc loại hình di sản gì? Loại hình di sản của Nghi lễ mo thổ công bản người Tày Văn Bàn? Thuộc loại hình Tập quán xã hội và tín ngưỡng. Di sản VHPVT Tín ngưỡng Tày Văn Bàn"
 },
 {
  "id": "LC-D007",
  "chuDe": "Di sản VHPVT",
  "tieu": "Lễ hội",
  "diaBan": "Dao Đỏ Sa Pa",
  "q": "Lễ hội Pút tồng của người Dao đỏ được phân bố ở đâu tại thị xã Sa Pa (Huyện Sa Pa cũ)?",
  "a": "Xã Tả Phìn.",
  "tim": "Lễ hội Pút tồng của người Dao đỏ được phân bố ở đâu tại thị xã Sa Pa (Huyện Sa Pa cũ)? Lễ hội Pút tồng Dao Đỏ diễn ra ở xã nào của Sa Pa? Xã Tả Phìn. Di sản VHPVT Lễ hội Dao Đỏ Sa Pa"
 },
 {
  "id": "LC-D008",
  "chuDe": "Di sản VHPVT",
  "tieu": "Tín ngưỡng",
  "diaBan": "Mông Mường Khương",
  "q": "Trống trong nghi lễ của người Mông ở huyện Mường Khương có địa bàn phân bố tại thời điểm lập hồ sơ là những xã nào?",
  "a": "Tả Ngài Chồ, Cao Sơn, Lùng Khấu Nhin, Pha Long, Tả Thàng, Dìn Chin, Bản Lầu, La Pán Tẩn.",
  "tim": "Trống trong nghi lễ của người Mông ở huyện Mường Khương có địa bàn phân bố tại thời điểm lập hồ sơ là những xã nào? Trống nghi lễ người Mông Mường Khương phân bố ở đâu? Tả Ngài Chồ, Cao Sơn, Lùng Khấu Nhin, Pha Long, Tả Thàng, Dìn Chin, Bản Lầu, La Pán Tẩn. Di sản VHPVT Tín ngưỡng Mông Mường Khương"
 },
 {
  "id": "LC-D009",
  "chuDe": "Di sản VHPVT",
  "tieu": "UNESCO",
  "diaBan": "Tày, Nùng, Thái",
  "q": "Di sản Thực hành Then của người Tày, Nùng, Thái được UNESCO ghi danh vào năm nào?",
  "a": "Năm 2019 (ngày 12/12/2019).",
  "tim": "Di sản Thực hành Then của người Tày, Nùng, Thái được UNESCO ghi danh vào năm nào? Then Tày, Nùng, Thái được UNESCO công nhận năm nào? Năm 2019 (ngày 12/12/2019). Di sản VHPVT UNESCO Tày, Nùng, Thái"
 },
 {
  "id": "LC-D010",
  "chuDe": "Di sản VHPVT",
  "tieu": "Nghề thủ công",
  "diaBan": "Dao Đỏ Sa Pa",
  "q": "Di sản nào của người Dao Đỏ tại huyện Sa Pa (nay là TX Sa Pa) liên quan đến nghề thủ công truyền thống được ghi danh?",
  "a": "Nghề chạm khắc bạc của người Dao Đỏ huyện Sa Pa tỉnh Lào Cai.",
  "tim": "Di sản nào của người Dao Đỏ tại huyện Sa Pa (nay là TX Sa Pa) liên quan đến nghề thủ công truyền thống được ghi danh? Nghề thủ công truyền thống nào của người Dao Đỏ Sa Pa được công nhận? Nghề chạm khắc bạc của người Dao Đỏ huyện Sa Pa tỉnh Lào Cai. Di sản VHPVT Nghề thủ công Dao Đỏ Sa Pa"
 },
 {
  "id": "LC-D011",
  "chuDe": "Di sản VHPVT",
  "tieu": "Tri thức dân gian",
  "diaBan": "Hà Nhì Bát Xát",
  "q": "Tri thức dân gian trong canh tác ruộng bậc thang của người Hà Nhì ở huyện Bát Xát phân bố tại các xã nào?",
  "a": "Y Tý, Nậm Pung, Trịnh Tường.",
  "tim": "Tri thức dân gian trong canh tác ruộng bậc thang của người Hà Nhì ở huyện Bát Xát phân bố tại các xã nào? Ruộng bậc thang Hà Nhì Bát Xát tập trung ở đâu? Y Tý, Nậm Pung, Trịnh Tường. Di sản VHPVT Tri thức dân gian Hà Nhì Bát Xát"
 },
 {
  "id": "LC-D012",
  "chuDe": "Di sản VHPVT",
  "tieu": "Loại hình",
  "diaBan": "Nùng Dín Mường Khương",
  "q": "Di sản Nghề Chàng slaw của người Nùng Dín (Tranh cắt giấy) huyện Mường Khương thuộc loại hình di sản nào?",
  "a": "Nghề thủ công truyền thống.",
  "tim": "Di sản Nghề Chàng slaw của người Nùng Dín (Tranh cắt giấy) huyện Mường Khương thuộc loại hình di sản nào? Loại hình di sản của nghề Chàng slaw Nùng Dín? Nghề thủ công truyền thống. Di sản VHPVT Loại hình Nùng Dín Mường Khương"
 },
 {
  "id": "LC-D013",
  "chuDe": "Di tích",
  "tieu": "Thống kê",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Tính đến tháng 6/2025, tỉnh Lào Cai có tổng cộng bao nhiêu Di tích cấp Quốc gia?",
  "a": "Tỉnh có 34 di tích cấp quốc gia.",
  "tim": "Tính đến tháng 6/2025, tỉnh Lào Cai có tổng cộng bao nhiêu Di tích cấp Quốc gia? Tổng số di tích cấp Quốc gia của Lào Cai? Tỉnh có 34 di tích cấp quốc gia. Di tích Thống kê Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-D014",
  "chuDe": "Di tích",
  "tieu": "Cấp Đặc biệt",
  "diaBan": "Yên Bái (Phụ)",
  "q": "Di tích cấp Quốc gia đặc biệt duy nhất được liệt kê trong Biểu tổng hợp (tính đến T6/2025) là gì?",
  "a": "Ruộng bậc thang Mù Cang Chải.",
  "tim": "Di tích cấp Quốc gia đặc biệt duy nhất được liệt kê trong Biểu tổng hợp (tính đến T6/2025) là gì? Di tích Quốc gia Đặc biệt nào được đề cập trong danh sách? Ruộng bậc thang Mù Cang Chải. Di tích Cấp Đặc biệt Yên Bái (Phụ)"
 },
 {
  "id": "LC-D015",
  "chuDe": "Di tích",
  "tieu": "Lịch sử",
  "diaBan": "Bảo Yên",
  "q": "Di tích lịch sử văn hóa Đền Bảo Hà nằm ở đâu?",
  "a": "Xã Bảo Hà, huyện Bảo Yên.",
  "tim": "Di tích lịch sử văn hóa Đền Bảo Hà nằm ở đâu? Đền Bảo Hà (Di tích quốc gia) thuộc xã/huyện nào? Xã Bảo Hà, huyện Bảo Yên. Di tích Lịch sử Bảo Yên"
 },
 {
  "id": "LC-D016",
  "chuDe": "Di tích",
  "tieu": "Khảo cổ",
  "diaBan": "Sa Pa",
  "q": "Khu chạm khắc đá cổ Sa Pa được xếp hạng di tích Khảo cổ vào ngày tháng năm nào?",
  "a": "Ngày 20/7/1994.",
  "tim": "Khu chạm khắc đá cổ Sa Pa được xếp hạng di tích Khảo cổ vào ngày tháng năm nào? Ngày công nhận Di tích Khu chạm khắc đá cổ Sa Pa? Ngày 20/7/1994. Di tích Khảo cổ Sa Pa"
 },
 {
  "id": "LC-D017",
  "chuDe": "Di tích",
  "tieu": "Danh thắng",
  "diaBan": "Bát Xát",
  "q": "Di tích danh lam thắng cảnh Động Mường Vi nằm ở đâu (huyện nào) và thuộc loại hình gì?",
  "a": "Xã Mường Vi, huyện Bát Xát; loại hình Danh lam thắng cảnh.",
  "tim": "Di tích danh lam thắng cảnh Động Mường Vi nằm ở đâu (huyện nào) và thuộc loại hình gì? Động Mường Vi thuộc huyện nào và loại hình di tích là gì? Xã Mường Vi, huyện Bát Xát; loại hình Danh lam thắng cảnh. Di tích Danh thắng Bát Xát"
 },
 {
  "id": "LC-D018",
  "chuDe": "Di tích",
  "tieu": "Kiến trúc",
  "diaBan": "Bắc Hà",
  "q": "Nhà Hoàng A Tưởng ở Bắc Hà thuộc loại hình di tích nào và đơn vị nào trực tiếp quản lý (theo dữ liệu)?",
  "a": "Loại hình Kiến trúc nghệ thuật; đơn vị quản lý là Trung tâm Thông tin và Xúc tiến Du lịch - Sở Văn hoá, Thể thao và Du lịch.",
  "tim": "Nhà Hoàng A Tưởng ở Bắc Hà thuộc loại hình di tích nào và đơn vị nào trực tiếp quản lý (theo dữ liệu)? Loại hình di tích và đơn vị quản lý Nhà Hoàng A Tưởng? Loại hình Kiến trúc nghệ thuật; đơn vị quản lý là Trung tâm Thông tin và Xúc tiến Du lịch - Sở Văn hoá, Thể thao và Du lịch. Di tích Kiến trúc Bắc Hà"
 },
 {
  "id": "LC-D019",
  "chuDe": "Di tích",
  "tieu": "Lịch sử",
  "diaBan": "Bắc Hà",
  "q": "Di tích lịch sử Đền Trung Đô thuộc xã/huyện nào của tỉnh Lào Cai?",
  "a": "Thôn Trung Đô, xã Bảo Nhai, huyện Bắc Hà.",
  "tim": "Di tích lịch sử Đền Trung Đô thuộc xã/huyện nào của tỉnh Lào Cai? Đền Trung Đô nằm ở vị trí nào? Thôn Trung Đô, xã Bảo Nhai, huyện Bắc Hà. Di tích Lịch sử Bắc Hà"
 },
 {
  "id": "LC-D020",
  "chuDe": "Di tích",
  "tieu": "Lịch sử",
  "diaBan": "TP Lào Cai",
  "q": "Di tích lịch sử Đền Thượng và Đền Mẫu ở thành phố Lào Cai thuộc phường nào?",
  "a": "Phường Lào Cai.",
  "tim": "Di tích lịch sử Đền Thượng và Đền Mẫu ở thành phố Lào Cai thuộc phường nào? Đền Thượng và Đền Mẫu nằm ở phường nào của TP Lào Cai? Phường Lào Cai. Di tích Lịch sử TP Lào Cai"
 },
 {
  "id": "LC-D021",
  "chuDe": "Di sản VHPVT",
  "tieu": "Nghệ thuật trình diễn",
  "diaBan": "Mông",
  "q": "Di sản Nghệ thuật khèn của người Mông được Bộ VHTTDL đưa vào danh mục theo Quyết định số và ngày nào?",
  "a": "Quyết định 1401/ QĐ-BVHTTDL ngày 01/06/2023.",
  "tim": "Di sản Nghệ thuật khèn của người Mông được Bộ VHTTDL đưa vào danh mục theo Quyết định số và ngày nào? Ngày công nhận chính thức nghệ thuật khèn Mông là di sản quốc gia? Quyết định 1401/ QĐ-BVHTTDL ngày 01/06/2023. Di sản VHPVT Nghệ thuật trình diễn Mông"
 },
 {
  "id": "LC-D022",
  "chuDe": "Di tích",
  "tieu": "Thống kê",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Tính đến tháng 6/2026, Lào Cai có tổng cộng bao nhiêu Di tích cấp Tỉnh?",
  "a": "Lào Cai có 175 Di tích cấp Tỉnh.",
  "tim": "Tính đến tháng 6/2026, Lào Cai có tổng cộng bao nhiêu Di tích cấp Tỉnh? Số lượng Di tích cấp Tỉnh trên địa bàn Lào Cai? Lào Cai có 175 Di tích cấp Tỉnh. Di tích Thống kê Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-D023",
  "chuDe": "Di tích",
  "tieu": "Danh thắng",
  "diaBan": "TX Sa Pa",
  "q": "Di tích cấp tỉnh Thác Cát Cát (Di tích cấp tỉnh số 161) nằm ở xã/phường nào tại thị xã Sa Pa và thuộc loại hình gì?",
  "a": "Nằm tại xã Tả Van, thị xã Sa Pa, thuộc loại hình Danh lam thắng cảnh.",
  "tim": "Di tích cấp tỉnh Thác Cát Cát (Di tích cấp tỉnh số 161) nằm ở xã/phường nào tại thị xã Sa Pa và thuộc loại hình gì? Thác Cát Cát ở đâu và được xếp hạng loại hình di tích gì? Nằm tại xã Tả Van, thị xã Sa Pa, thuộc loại hình Danh lam thắng cảnh. Di tích Danh thắng TX Sa Pa"
 },
 {
  "id": "LC-D024",
  "chuDe": "Di sản VHPVT",
  "tieu": "Tri thức dân gian",
  "diaBan": "Mông",
  "q": "Di sản Nghệ thuật dùng sáp ong tạo hoa văn trên vải của người Mông thuộc loại hình di sản gì?",
  "a": "Tri thức dân gian.",
  "tim": "Di sản Nghệ thuật dùng sáp ong tạo hoa văn trên vải của người Mông thuộc loại hình di sản gì? Sáp ong tạo hoa văn của người Mông thuộc loại hình di sản nào? Tri thức dân gian. Di sản VHPVT Tri thức dân gian Mông"
 },
 {
  "id": "LC-D025",
  "chuDe": "Di tích",
  "tieu": "Kiến trúc nghệ thuật",
  "diaBan": "TP Lào Cai",
  "q": "Tháp tùng Đền Bảo Hà (Di tích cấp quốc gia) nằm ở địa chỉ cụ thể nào?",
  "a": "Xã Bảo Hà, huyện Bảo Yên.",
  "tim": "Tháp tùng Đền Bảo Hà (Di tích cấp quốc gia) nằm ở địa chỉ cụ thể nào? Tháp tùng Đền Bảo Hà (Di tích số 29) nằm ở đâu? Xã Bảo Hà, huyện Bảo Yên. Di tích Kiến trúc nghệ thuật TP Lào Cai"
 },
 {
  "id": "LC-D026",
  "chuDe": "Di sản VHPVT",
  "tieu": "Lễ hội",
  "diaBan": "Thái",
  "q": "Lễ Xên bản, Xên mường của người Thái (Di sản số 34) thuộc loại hình di sản gì?",
  "a": "Lễ hội truyền thống.",
  "tim": "Lễ Xên bản, Xên mường của người Thái (Di sản số 34) thuộc loại hình di sản gì? Loại hình di sản của Lễ Xên bản, Xên mường người Thái? Lễ hội truyền thống. Di sản VHPVT Lễ hội Thái"
 },
 {
  "id": "LC-D027",
  "chuDe": "Di tích",
  "tieu": "Khảo cổ",
  "diaBan": "Bát Xát",
  "q": "Di tích Đường đá cổ Pavie (Di tích cấp tỉnh số 165) nằm ở thôn và xã nào của huyện Bát Xát?",
  "a": "Thôn Nhìu Cồ San, xã Sàng Ma Sáo, huyện Bát Xát (nay là xã Dền Sáng).",
  "tim": "Di tích Đường đá cổ Pavie (Di tích cấp tỉnh số 165) nằm ở thôn và xã nào của huyện Bát Xát? Địa điểm cụ thể của Đường đá cổ Pavie tại Bát Xát? Thôn Nhìu Cồ San, xã Sàng Ma Sáo, huyện Bát Xát (nay là xã Dền Sáng). Di tích Khảo cổ Bát Xát"
 },
 {
  "id": "LC-D028",
  "chuDe": "Di sản VHPVT",
  "tieu": "Tập quán xã hội",
  "diaBan": "Dao",
  "q": "Di sản Nghi lễ cúng rừng của người Dao ở Lào Cai được ghi danh theo Quyết định số và ngày nào?",
  "a": "Quyết định 3309/QĐ-BVHTTDL ngày 16/11/2022.",
  "tim": "Di sản Nghi lễ cúng rừng của người Dao ở Lào Cai được ghi danh theo Quyết định số và ngày nào? Ngày công nhận Nghi lễ cúng rừng của người Dao là di sản quốc gia? Quyết định 3309/QĐ-BVHTTDL ngày 16/11/2022. Di sản VHPVT Tập quán xã hội Dao"
 },
 {
  "id": "LC-D029",
  "chuDe": "Di tích",
  "tieu": "Danh thắng",
  "diaBan": "Bát Xát",
  "q": "Thác Ong chúa (Di tích cấp tỉnh số 166) nằm ở xã nào thuộc huyện Bát Xát?",
  "a": "Xã Sàng Ma Sáo, huyện Bát Xát (nay là xã Dền Sáng).",
  "tim": "Thác Ong chúa (Di tích cấp tỉnh số 166) nằm ở xã nào thuộc huyện Bát Xát? Thác Ong chúa (Di tích danh thắng) nằm ở xã nào? Xã Sàng Ma Sáo, huyện Bát Xát (nay là xã Dền Sáng). Di tích Danh thắng Bát Xát"
 },
 {
  "id": "LC-D030",
  "chuDe": "Di sản VHPVT",
  "tieu": "Tín ngưỡng",
  "diaBan": "Tày Văn Bàn",
  "q": "Di sản Thực hành tín ngưỡng thờ cúng tổ tiên của người Tày ở huyện Văn Bàn được ghi danh theo Quyết định số bao nhiêu?",
  "a": "Quyết định 1877/QĐ-BVHTTDL.",
  "tim": "Di sản Thực hành tín ngưỡng thờ cúng tổ tiên của người Tày ở huyện Văn Bàn được ghi danh theo Quyết định số bao nhiêu? Số quyết định công nhận thờ cúng tổ tiên người Tày Văn Bàn là di sản? Quyết định 1877/QĐ-BVHTTDL. Di sản VHPVT Tín ngưỡng Tày Văn Bàn"
 },
 {
  "id": "LC-D031",
  "chuDe": "Di tích",
  "tieu": "Lịch sử",
  "diaBan": "TP Lào Cai",
  "q": "Đền Đôi Cô (Di tích cấp quốc gia số 13) nằm ở phường nào, thành phố Lào Cai?",
  "a": "Phường Cốc Lếu, thành phố Lào Cai.",
  "tim": "Đền Đôi Cô (Di tích cấp quốc gia số 13) nằm ở phường nào, thành phố Lào Cai? Vị trí Đền Đôi Cô tại TP Lào Cai? Phường Cốc Lếu, thành phố Lào Cai. Di tích Lịch sử TP Lào Cai"
 },
 {
  "id": "LC-D032",
  "chuDe": "Di sản VHPVT",
  "tieu": "Nghề thủ công",
  "diaBan": "Mông Bát Xát",
  "q": "Nghề rèn truyền thống của người Mông ở huyện Bát Xát phân bố chủ yếu tại những xã nào?",
  "a": "Xã Mường Hum, Dền Sáng, Nậm Pung, Pa Cheo.",
  "tim": "Nghề rèn truyền thống của người Mông ở huyện Bát Xát phân bố chủ yếu tại những xã nào? Nghề rèn Mông Bát Xát tập trung ở những xã nào? Xã Mường Hum, Dền Sáng, Nậm Pung, Pa Cheo. Di sản VHPVT Nghề thủ công Mông Bát Xát"
 },
 {
  "id": "LC-D033",
  "chuDe": "Di tích",
  "tieu": "Danh thắng",
  "diaBan": "TX Sa Pa",
  "q": "Danh lam thắng cảnh Khu vực Đỉnh Fansipan (Di tích cấp tỉnh số 163) nằm ở xã nào của thị xã Sa Pa?",
  "a": "Xã Hoàng Liên, thị xã Sa Pa.",
  "tim": "Danh lam thắng cảnh Khu vực Đỉnh Fansipan (Di tích cấp tỉnh số 163) nằm ở xã nào của thị xã Sa Pa? Vị trí Đỉnh Fansipan (Di tích cấp tỉnh)? Xã Hoàng Liên, thị xã Sa Pa. Di tích Danh thắng TX Sa Pa"
 },
 {
  "id": "LC-D034",
  "chuDe": "Di sản VHPVT",
  "tieu": "Nghệ thuật trình diễn",
  "diaBan": "Tày",
  "q": "Di sản Nghệ thuật trình diễn dân gian hát then của người Tày thuộc loại hình nào?",
  "a": "Nghệ thuật trình diễn dân gian.",
  "tim": "Di sản Nghệ thuật trình diễn dân gian hát then của người Tày thuộc loại hình nào? Loại hình di sản của nghệ thuật trình diễn Hát Then người Tày? Nghệ thuật trình diễn dân gian. Di sản VHPVT Nghệ thuật trình diễn Tày"
 },
 {
  "id": "LC-D035",
  "chuDe": "Di tích",
  "tieu": "Lịch sử",
  "diaBan": "Bảo Thắng",
  "q": "Đền Trung (Di tích cấp quốc gia số 17) nằm ở xã nào của huyện Bảo Thắng?",
  "a": "Xã Phố Lu, huyện Bảo Thắng.",
  "tim": "Đền Trung (Di tích cấp quốc gia số 17) nằm ở xã nào của huyện Bảo Thắng? Vị trí Đền Trung (Di tích lịch sử)? Xã Phố Lu, huyện Bảo Thắng. Di tích Lịch sử Bảo Thắng"
 },
 {
  "id": "LC-D036",
  "chuDe": "Di sản VHPVT",
  "tieu": "Tín ngưỡng",
  "diaBan": "Phù Lá",
  "q": "Nghi lễ cúng tổ tiên của người Phù Lá (Di sản số 41) phân bố tại xã nào thuộc huyện Si Ma Cai?",
  "a": "Xã Nàn Sán.",
  "tim": "Nghi lễ cúng tổ tiên của người Phù Lá (Di sản số 41) phân bố tại xã nào thuộc huyện Si Ma Cai? Nghi lễ cúng tổ tiên người Phù Lá Si Ma Cai tập trung ở đâu? Xã Nàn Sán. Di sản VHPVT Tín ngưỡng Phù Lá"
 },
 {
  "id": "LC-D037",
  "chuDe": "Di tích",
  "tieu": "Khảo cổ",
  "diaBan": "Bảo Thắng",
  "q": "Địa điểm khảo cổ Hang Con Én (Di tích cấp quốc gia số 30) nằm ở xã nào?",
  "a": "Xã Tân Thượng, huyện Văn Bàn.",
  "tim": "Địa điểm khảo cổ Hang Con Én (Di tích cấp quốc gia số 30) nằm ở xã nào? Hang Con Én (Di tích khảo cổ) nằm ở xã nào của Lào Cai? Xã Tân Thượng, huyện Văn Bàn. Di tích Khảo cổ Bảo Thắng"
 },
 {
  "id": "LC-D038",
  "chuDe": "Di sản VHPVT",
  "tieu": "Tập quán xã hội",
  "diaBan": "Dao Đỏ",
  "q": "Di sản Tập quán xã hội và tín ngưỡng cúng Ốc Bó (Cúng 7 dòng họ) của người Dao Đỏ ở Văn Bàn được ghi danh theo Quyết định số và ngày nào?",
  "a": "Quyết định 3309/QĐ-BVHTTDL ngày 16/11/2022.",
  "tim": "Di sản Tập quán xã hội và tín ngưỡng cúng Ốc Bó (Cúng 7 dòng họ) của người Dao Đỏ ở Văn Bàn được ghi danh theo Quyết định số và ngày nào? Ngày công nhận Nghi lễ cúng 7 dòng họ Dao Đỏ Văn Bàn là di sản quốc gia? Quyết định 3309/QĐ-BVHTTDL ngày 16/11/2022. Di sản VHPVT Tập quán xã hội Dao Đỏ"
 },
 {
  "id": "LC-D039",
  "chuDe": "Di tích",
  "tieu": "Danh thắng",
  "diaBan": "TX Sa Pa",
  "q": "Di tích danh lam thắng cảnh Ngũ Chỉ Sơn (Di tích cấp tỉnh số 164) nằm ở thôn và xã nào?",
  "a": "Thôn Sín Thầu 1, 2; thôn Sín Chải, xã Ngũ Chỉ Sơn, TX Sa Pa.",
  "tim": "Di tích danh lam thắng cảnh Ngũ Chỉ Sơn (Di tích cấp tỉnh số 164) nằm ở thôn và xã nào? Vị trí chính xác của Danh thắng Ngũ Chỉ Sơn (Di tích cấp tỉnh)? Thôn Sín Thầu 1, 2; thôn Sín Chải, xã Ngũ Chỉ Sơn, TX Sa Pa. Di tích Danh thắng TX Sa Pa"
 },
 {
  "id": "LC-D040",
  "chuDe": "Di sản VHPVT",
  "tieu": "Tập quán xã hội",
  "diaBan": "Nùng",
  "q": "Di sản Tập quán xã hội và tín ngưỡng cúng Pán thề (cúng rừng) của người Nùng Dín ở Mường Khương được phân bố tại những xã nào?",
  "a": "Xã Tả Ngải Chồ, Dìn Chin, Lùng Khấu Nhin, Pha Long.",
  "tim": "Di sản Tập quán xã hội và tín ngưỡng cúng Pán thề (cúng rừng) của người Nùng Dín ở Mường Khương được phân bố tại những xã nào? Cúng Pán thề người Nùng Dín Mường Khương được tổ chức ở đâu? Xã Tả Ngải Chồ, Dìn Chin, Lùng Khấu Nhin, Pha Long. Di sản VHPVT Tập quán xã hội Nùng"
 },
 {
  "id": "LC-D41",
  "chuDe": "Di sản VHPVT",
  "tieu": "Nghệ thuật trình diễn",
  "diaBan": "Mông Văn Chấn",
  "q": "Di sản Nghệ thuật khèn của người Mông được ghi danh ở những huyện nào, có bao gồm Văn Chấn không?",
  "a": "Di sản Nghệ thuật khèn của người Mông phân bố tại Huyện Mù Cang Chải, huyện Trạm Tấu, và huyện Văn Chấn.",
  "tim": "Di sản Nghệ thuật khèn của người Mông được ghi danh ở những huyện nào, có bao gồm Văn Chấn không? Các huyện nào được công nhận di sản nghệ thuật khèn Mông? Di sản Nghệ thuật khèn của người Mông phân bố tại Huyện Mù Cang Chải, huyện Trạm Tấu, và huyện Văn Chấn. Di sản VHPVT Nghệ thuật trình diễn Mông Văn Chấn"
 },
 {
  "id": "LC-D42",
  "chuDe": "Di sản VHPVT",
  "tieu": "Tri thức dân gian",
  "diaBan": "Mông Văn Chấn",
  "q": "Di sản Nghệ thuật dùng sáp ong tạo hoa văn trên vải của người Mông tại Văn Chấn thuộc loại hình di sản nào?",
  "a": "Thuộc loại hình Tri thức dân gian.",
  "tim": "Di sản Nghệ thuật dùng sáp ong tạo hoa văn trên vải của người Mông tại Văn Chấn thuộc loại hình di sản nào? Loại hình di sản của nghệ thuật tạo hoa văn bằng sáp ong Mông Văn Chấn là gì? Thuộc loại hình Tri thức dân gian. Di sản VHPVT Tri thức dân gian Mông Văn Chấn"
 },
 {
  "id": "LC-D43",
  "chuDe": "Di sản VHPVT",
  "tieu": "Lễ hội",
  "diaBan": "Mông Văn Chấn",
  "q": "Lễ hội Gầu tào của người Mông ở Văn Chấn được Bộ VHTTDL ghi danh theo Quyết định số và ngày nào?",
  "a": "Quyết định số 2318/QĐ-BVHTTDL ngày 09/08/2024.",
  "tim": "Lễ hội Gầu tào của người Mông ở Văn Chấn được Bộ VHTTDL ghi danh theo Quyết định số và ngày nào? Ngày và số Quyết định công nhận Lễ hội Gầu tào Mông Văn Chấn là di sản quốc gia? Quyết định số 2318/QĐ-BVHTTDL ngày 09/08/2024. Di sản VHPVT Lễ hội Mông Văn Chấn"
 },
 {
  "id": "LC-D44",
  "chuDe": "Di sản VHPVT",
  "tieu": "Nghệ thuật trình diễn",
  "diaBan": "Mông Văn Chấn",
  "q": "Nghệ thuật trình diễn Khèn Mông ở Văn Chấn được công nhận Di sản VHPVT quốc gia vào năm nào?",
  "a": "Được công nhận vào năm 2023 (theo Quyết định 1401/ QĐ-BVHTTDL ngày 01/06/2023).",
  "tim": "Nghệ thuật trình diễn Khèn Mông ở Văn Chấn được công nhận Di sản VHPVT quốc gia vào năm nào? Khèn Mông ở Văn Chấn được công nhận là di sản quốc gia năm nào? Được công nhận vào năm 2023 (theo Quyết định 1401/ QĐ-BVHTTDL ngày 01/06/2023). Di sản VHPVT Nghệ thuật trình diễn Mông Văn Chấn"
 },
 {
  "id": "LC-D45",
  "chuDe": "Di sản VHPVT",
  "tieu": "Lễ hội",
  "diaBan": "Mông Văn Chấn",
  "q": "Ngoài Văn Chấn, Lễ hội Gầu tào của người Mông còn được phân bố ở những huyện nào khác được ghi nhận trong danh sách?",
  "a": "Lễ hội Gầu tào của người Mông còn phân bố tại Huyện Trạm Tấu và huyện Mù Cang Chải.",
  "tim": "Ngoài Văn Chấn, Lễ hội Gầu tào của người Mông còn được phân bố ở những huyện nào khác được ghi nhận trong danh sách? Các huyện nào khác ngoài Văn Chấn có Lễ hội Gầu tào được ghi danh? Lễ hội Gầu tào của người Mông còn phân bố tại Huyện Trạm Tấu và huyện Mù Cang Chải. Di sản VHPVT Lễ hội Mông Văn Chấn"
 },
 {
  "id": "LC-D46",
  "chuDe": "Di tích",
  "tieu": "Lịch sử",
  "diaBan": "Yên Bái (cũ)",
  "q": "Di tích lịch sử cấp Quốc gia được công nhận từ năm nào sớm nhất ở Lào Cai?",
  "a": "Đó là Lễ đài sân vận động (Phường Hồng Hà, TP Yên Bái), được công nhận ngày 16/11/1988 (theo Quyết định 1288/VH-QĐ).",
  "tim": "Di tích lịch sử cấp Quốc gia được công nhận từ năm nào sớm nhất ở Lào Cai? Di tích Quốc gia nào được công nhận lâu nhất? Đó là Lễ đài sân vận động (Phường Hồng Hà, TP Yên Bái), được công nhận ngày 16/11/1988 (theo Quyết định 1288/VH-QĐ). Di tích Lịch sử Yên Bái (cũ)"
 },
 {
  "id": "LC-D47",
  "chuDe": "Di sản VHPVT",
  "tieu": "Nghệ thuật trình diễn",
  "diaBan": "Dao",
  "q": "Tên của loại hình hát dân gian của người Dao ở Lào Cai được công nhận là Di sản Văn hóa Phi vật thể Quốc gia là gì?",
  "a": "Đó là Hát Páo Dung của người Dao, thuộc loại hình Nghệ thuật trình diễn dân gian.",
  "tim": "Tên của loại hình hát dân gian của người Dao ở Lào Cai được công nhận là Di sản Văn hóa Phi vật thể Quốc gia là gì? Người Dao có loại hát truyền thống nào là di sản quốc gia? Đó là Hát Páo Dung của người Dao, thuộc loại hình Nghệ thuật trình diễn dân gian. Di sản VHPVT Nghệ thuật trình diễn Dao"
 },
 {
  "id": "LC-D48",
  "chuDe": "Di sản VHPVT",
  "tieu": "Tri thức dân gian",
  "diaBan": "Dao",
  "q": "Bài thuốc tắm lá nổi tiếng của người Dao có được công nhận là Di sản Văn hóa Phi vật thể Quốc gia không?",
  "a": "Có. Đó là Tri thức và thực hành Y học cổ truyền về bài thuốc tắm lá của người Dao, thuộc loại hình Tri thức dân gian.",
  "tim": "Bài thuốc tắm lá nổi tiếng của người Dao có được công nhận là Di sản Văn hóa Phi vật thể Quốc gia không? Tri thức về thuốc tắm của người Dao có phải là di sản quốc gia không? Có. Đó là Tri thức và thực hành Y học cổ truyền về bài thuốc tắm lá của người Dao, thuộc loại hình Tri thức dân gian. Di sản VHPVT Tri thức dân gian Dao"
 },
 {
  "id": "LC-D49",
  "chuDe": "Di tích",
  "tieu": "Lịch sử",
  "diaBan": "TP Lào Cai",
  "q": "Cửa khẩu Quốc tế Lào Cai được xếp loại là Di tích gì (Lịch sử, Kiến trúc, hay Danh thắng)?",
  "a": "Cửa khẩu Quốc tế Lào Cai (Di tích số 12) được xếp loại Di tích lịch sử cấp Quốc gia.",
  "tim": "Cửa khẩu Quốc tế Lào Cai được xếp loại là Di tích gì (Lịch sử, Kiến trúc, hay Danh thắng)? Cửa khẩu Quốc tế Lào Cai được coi là di tích loại gì? Cửa khẩu Quốc tế Lào Cai (Di tích số 12) được xếp loại Di tích lịch sử cấp Quốc gia. Di tích Lịch sử TP Lào Cai"
 },
 {
  "id": "LC-D50",
  "chuDe": "Di tích",
  "tieu": "Danh thắng",
  "diaBan": "TX Sa Pa",
  "q": "Địa điểm nổi tiếng nào ở Sa Pa có tên là Cổng trời và nó thuộc phường/xã nào?",
  "a": "Đó là Cổng Trời Sa Pa (Di tích cấp tỉnh số 162), nằm ở phường Ô Quý Hồ, thị xã Sa Pa.",
  "tim": "Địa điểm nổi tiếng nào ở Sa Pa có tên là Cổng trời và nó thuộc phường/xã nào? Cổng trời Sa Pa nằm ở đâu? Đó là Cổng Trời Sa Pa (Di tích cấp tỉnh số 162), nằm ở phường Ô Quý Hồ, thị xã Sa Pa. Di tích Danh thắng TX Sa Pa"
 },
 {
  "id": "LC-D51",
  "chuDe": "Di sản VHPVT",
  "tieu": "Lễ hội",
  "diaBan": "Giáy",
  "q": "Lễ hội Khu Già Già (lễ cúng rừng) của người Giáy ở Bảo Thắng được công nhận Di sản VHPVT Quốc gia vào năm nào?",
  "a": "Lễ hội này được công nhận là Di sản quốc gia vào năm 2022 (theo Quyết định 3309/QĐ-BVHTTDL ngày 16/11/2022).",
  "tim": "Lễ hội Khu Già Già (lễ cúng rừng) của người Giáy ở Bảo Thắng được công nhận Di sản VHPVT Quốc gia vào năm nào? Lễ cúng rừng của người Giáy (Khu Già Già) được công nhận là di sản quốc gia năm nào? Lễ hội này được công nhận là Di sản quốc gia vào năm 2022 (theo Quyết định 3309/QĐ-BVHTTDL ngày 16/11/2022). Di sản VHPVT Lễ hội Giáy"
 },
 {
  "id": "LC-D52",
  "chuDe": "Di tích",
  "tieu": "Lịch sử",
  "diaBan": "Bảo Thắng",
  "q": "Đền Mẫu Thượng (Di tích cấp Quốc gia) nằm ở thôn và xã nào của huyện Bảo Thắng?",
  "a": "Nằm ở thôn Hòa Lạc, xã Sơn Hà, huyện Bảo Thắng.",
  "tim": "Đền Mẫu Thượng (Di tích cấp Quốc gia) nằm ở thôn và xã nào của huyện Bảo Thắng? Đền Mẫu Thượng thuộc xã/huyện nào? Nằm ở thôn Hòa Lạc, xã Sơn Hà, huyện Bảo Thắng. Di tích Lịch sử Bảo Thắng"
 },
 {
  "id": "LC-D53",
  "chuDe": "Di sản VHPVT",
  "tieu": "Nghệ thuật trình diễn",
  "diaBan": "Tày",
  "q": "Loại hình di sản nào của người Tày ở Bảo Yên liên quan đến nghệ thuật kể chuyện?",
  "a": "Đó là Nghệ thuật Kể chuyện cổ của người Tày (Di sản số 26), thuộc loại hình Nghệ thuật trình diễn dân gian.",
  "tim": "Loại hình di sản nào của người Tày ở Bảo Yên liên quan đến nghệ thuật kể chuyện? Người Tày có di sản kể chuyện cổ nào không? Đó là Nghệ thuật Kể chuyện cổ của người Tày (Di sản số 26), thuộc loại hình Nghệ thuật trình diễn dân gian. Di sản VHPVT Nghệ thuật trình diễn Tày"
 },
 {
  "id": "LC-D54",
  "chuDe": "Di tích",
  "tieu": "Lịch sử",
  "diaBan": "Bát Xát",
  "q": "Khu di tích lịch sử cách mạng xã Gia Phú được công nhận Di tích cấp Quốc gia vào năm nào?",
  "a": "Di tích này được công nhận vào năm 1996 (Quyết định số 771/QĐ-BVHTTDL, ngày 10/4/1996).",
  "tim": "Khu di tích lịch sử cách mạng xã Gia Phú được công nhận Di tích cấp Quốc gia vào năm nào? Năm công nhận Khu di tích lịch sử cách mạng xã Gia Phú là di tích Quốc gia? Di tích này được công nhận vào năm 1996 (Quyết định số 771/QĐ-BVHTTDL, ngày 10/4/1996). Di tích Lịch sử Bát Xát"
 },
 {
  "id": "LC-D55",
  "chuDe": "Di tích",
  "tieu": "Danh thắng",
  "diaBan": "Bắc Hà",
  "q": "Hang Rồng (Di tích cấp tỉnh) ở Bắc Hà nằm ở thôn, xã nào?",
  "a": "Nằm ở thôn Nậm Khòa, xã Thải Giàng Phố, huyện Bắc Hà.",
  "tim": "Hang Rồng (Di tích cấp tỉnh) ở Bắc Hà nằm ở thôn, xã nào? Hang Rồng Bắc Hà nằm ở xã nào? Nằm ở thôn Nậm Khòa, xã Thải Giàng Phố, huyện Bắc Hà. Di tích Danh thắng Bắc Hà"
 },
 {
  "id": "LC-D56",
  "chuDe": "Di sản VHPVT",
  "tieu": "Thống kê",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Di sản Văn hóa Phi vật thể (VHPVT) ở Lào Cai được chia thành bao nhiêu loại hình chính được Bộ công nhận?",
  "a": "có 7 loại hình chính (như Lễ hội TT, Nghệ thuật trình diễn DG, Tập quán xã hội và tín ngưỡng...).",
  "tim": "Di sản Văn hóa Phi vật thể (VHPVT) ở Lào Cai được chia thành bao nhiêu loại hình chính được Bộ công nhận? Các di sản VHPVT quốc gia Lào Cai có mấy nhóm loại hình? có 7 loại hình chính (như Lễ hội TT, Nghệ thuật trình diễn DG, Tập quán xã hội và tín ngưỡng...). Di sản VHPVT Thống kê Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-D57",
  "chuDe": "Di tích",
  "tieu": "Thống kê",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Tổng cộng tỉnh Lào Cai có bao nhiêu Di tích được xếp hạng (gồm cả cấp Quốc gia và cấp Tỉnh) tính đến tháng 6/2026?",
  "a": "Lào Cai có tổng cộng 210 di tích được xếp hạng các cấp (1 Di tích QG Đặc biệt, 34 Di tích QG, 175 Di tích Cấp tỉnh).",
  "tim": "Tổng cộng tỉnh Lào Cai có bao nhiêu Di tích được xếp hạng (gồm cả cấp Quốc gia và cấp Tỉnh) tính đến tháng 6/2026? Tổng số di tích được xếp hạng các cấp ở Lào Cai là bao nhiêu? Lào Cai có tổng cộng 210 di tích được xếp hạng các cấp (1 Di tích QG Đặc biệt, 34 Di tích QG, 175 Di tích Cấp tỉnh). Di tích Thống kê Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-D58",
  "chuDe": "Di sản VHPVT",
  "tieu": "Tín ngưỡng",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Loại hình Tập quán xã hội và tín ngưỡng có bao nhiêu Di sản VHPVT Quốc gia ở Lào Cai?",
  "a": "Loại hình Tập quán xã hội và tín ngưỡng có 21 di sản được công nhận là Di sản VHPVT Quốc gia.",
  "tim": "Loại hình Tập quán xã hội và tín ngưỡng có bao nhiêu Di sản VHPVT Quốc gia ở Lào Cai? Có bao nhiêu di sản nghi lễ/tín ngưỡng của Lào Cai là di sản quốc gia? Loại hình Tập quán xã hội và tín ngưỡng có 21 di sản được công nhận là Di sản VHPVT Quốc gia. Di sản VHPVT Tín ngưỡng Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-D59",
  "chuDe": "Di tích",
  "tieu": "Cấp Quốc gia",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Trong các Di tích cấp Quốc gia của tỉnh, loại hình Lịch sử chiếm bao nhiêu di tích?",
  "a": "Trong số 34 Di tích cấp Quốc gia, có 21 di tích được xếp loại Lịch sử.",
  "tim": "Trong các Di tích cấp Quốc gia của tỉnh, loại hình Lịch sử chiếm bao nhiêu di tích? Di tích lịch sử là loại hình phổ biến nhất ở cấp Quốc gia Lào Cai không? Trong số 34 Di tích cấp Quốc gia, có 21 di tích được xếp loại Lịch sử. Di tích Cấp Quốc gia Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-D60",
  "chuDe": "Di sản VHPVT",
  "tieu": "UNESCO",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Ngoài Kéo co và Then, còn có Di sản nào liên quan đến Lào Cai được UNESCO ghi danh?",
  "a": "Lào Cai còn liên quan đến Di sản Nghệ thuật Xòe Thái (ghi danh năm 2021) do phân bố trên địa bàn tỉnh (cũng như các tỉnh Tây Bắc khác).",
  "tim": "Ngoài Kéo co và Then, còn có Di sản nào liên quan đến Lào Cai được UNESCO ghi danh? Lào Cai còn liên quan đến di sản thế giới nào khác được UNESCO công nhận? Lào Cai còn liên quan đến Di sản Nghệ thuật Xòe Thái (ghi danh năm 2021) do phân bố trên địa bàn tỉnh (cũng như các tỉnh Tây Bắc khác). Di sản VHPVT UNESCO Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-D61",
  "chuDe": "Di tích",
  "tieu": "Lịch sử",
  "diaBan": "Sa Pa",
  "q": "Thị xã Sa Pa có tổng cộng bao nhiêu Di tích được xếp hạng cấp Quốc gia?",
  "a": "Thị xã Sa Pa có 6 Di tích được xếp hạng cấp Quốc gia (chủ yếu là Di tích Lịch sử và Khu chạm khắc đá cổ).",
  "tim": "Thị xã Sa Pa có tổng cộng bao nhiêu Di tích được xếp hạng cấp Quốc gia? Sa Pa có bao nhiêu di tích được công nhận là Di tích Quốc gia? Thị xã Sa Pa có 6 Di tích được xếp hạng cấp Quốc gia (chủ yếu là Di tích Lịch sử và Khu chạm khắc đá cổ). Di tích Lịch sử Sa Pa"
 },
 {
  "id": "LC-D62",
  "chuDe": "Di sản VHPVT",
  "tieu": "Tín ngưỡng",
  "diaBan": "Tày Lào Cai",
  "q": "Nghi lễ nào của người Tày ở Lào Cai được ghi danh là Di sản VHPVT Quốc gia liên quan đến việc mô phỏng cuộc chiến?",
  "a": "Đó là Di sản Nghi lễ cúng trạm (mô phỏng cuộc chiến) của người Tày, phân bố ở TP Lào Cai và Bát Xát.",
  "tim": "Nghi lễ nào của người Tày ở Lào Cai được ghi danh là Di sản VHPVT Quốc gia liên quan đến việc mô phỏng cuộc chiến? Nghi lễ cúng nào của người Tày có nội dung như mô phỏng chiến đấu? Đó là Di sản Nghi lễ cúng trạm (mô phỏng cuộc chiến) của người Tày, phân bố ở TP Lào Cai và Bát Xát. Di sản VHPVT Tín ngưỡng Tày Lào Cai"
 },
 {
  "id": "LC-D63",
  "chuDe": "Di tích",
  "tieu": "Danh thắng",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Di tích cấp Quốc gia nào của Lào Cai được xếp loại Danh lam thắng cảnh?",
  "a": "Di tích cấp Quốc gia Đặc biệt là Ruộng bậc thang Mù Cang Chải (phụ) và Khu chạm khắc đá cổ Sa Pa (cấp Quốc gia).",
  "tim": "Di tích cấp Quốc gia nào của Lào Cai được xếp loại Danh lam thắng cảnh? Tên các Danh lam thắng cảnh cấp Quốc gia của tỉnh Lào Cai? Di tích cấp Quốc gia Đặc biệt là Ruộng bậc thang Mù Cang Chải (phụ) và Khu chạm khắc đá cổ Sa Pa (cấp Quốc gia). Di tích Danh thắng Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-D64",
  "chuDe": "Di sản VHPVT",
  "tieu": "Tri thức dân gian",
  "diaBan": "Giáy",
  "q": "Di sản về Tri thức làm lúa nước của dân tộc nào ở Bát Xát được ghi danh?",
  "a": "Đó là Tri thức dân gian về quy trình trồng lúa nước của người Giáy ở Bát Xát.",
  "tim": "Di sản về Tri thức làm lúa nước của dân tộc nào ở Bát Xát được ghi danh? Người dân tộc nào ở Bát Xát có tri thức trồng lúa nước được công nhận là di sản? Đó là Tri thức dân gian về quy trình trồng lúa nước của người Giáy ở Bát Xát. Di sản VHPVT Tri thức dân gian Giáy"
 },
 {
  "id": "LC-D65",
  "chuDe": "Di tích",
  "tieu": "Kiến trúc",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Di tích Kiến trúc nghệ thuật cấp Quốc gia gần đây nhất (trong danh sách) được công nhận là di tích nào?",
  "a": "Đó là Chợ phiên Bắc Hà, được công nhận Di tích cấp Quốc gia vào ngày 19/12/2019.",
  "tim": "Di tích Kiến trúc nghệ thuật cấp Quốc gia gần đây nhất (trong danh sách) được công nhận là di tích nào? Di tích Kiến trúc nghệ thuật Quốc gia nào mới được công nhận gần đây nhất? Đó là Chợ phiên Bắc Hà, được công nhận Di tích cấp Quốc gia vào ngày 19/12/2019. Di tích Kiến trúc Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-D66",
  "chuDe": "Di sản VHPVT",
  "tieu": "Tiếng nói - chữ viết",
  "diaBan": "Pa Dí Mường Khương",
  "q": "Tên của loại chữ viết truyền thống của người Pa Dí ở Mường Khương được công nhận là Di sản VHPVT Quốc gia?",
  "a": "Đó là Di sản Chữ Nôm cổ của người Pa Dí (Di sản số 39).",
  "tim": "Tên của loại chữ viết truyền thống của người Pa Dí ở Mường Khương được công nhận là Di sản VHPVT Quốc gia? Chữ viết truyền thống của dân tộc Pa Dí ở Mường Khương là gì? Đó là Di sản Chữ Nôm cổ của người Pa Dí (Di sản số 39). Di sản VHPVT Tiếng nói - chữ viết Pa Dí Mường Khương"
 },
 {
  "id": "LC-D67",
  "chuDe": "Di sản VHPVT",
  "tieu": "Lễ hội",
  "diaBan": "Lô Lô Mường Khương",
  "q": "Lễ hội Khu Xá Trừ (Lễ cúng bản) của người Lô Lô ở Mường Khương được tổ chức ở xã nào?",
  "a": "Lễ hội này được tổ chức ở xã Pha Long.",
  "tim": "Lễ hội Khu Xá Trừ (Lễ cúng bản) của người Lô Lô ở Mường Khương được tổ chức ở xã nào? Lễ cúng bản của người Lô Lô Mường Khương diễn ra ở xã nào? Lễ hội này được tổ chức ở xã Pha Long. Di sản VHPVT Lễ hội Lô Lô Mường Khương"
 },
 {
  "id": "LC-D68",
  "chuDe": "Di tích",
  "tieu": "Khảo cổ",
  "diaBan": "Bát Xát",
  "q": "Hang Rồng (Di tích cấp tỉnh số 167) ở Bát Xát thuộc loại hình di tích gì và nằm ở thôn nào?",
  "a": "Di tích Khảo cổ; nằm ở thôn Phao Mờ, xã Cốc San.",
  "tim": "Hang Rồng (Di tích cấp tỉnh số 167) ở Bát Xát thuộc loại hình di tích gì và nằm ở thôn nào? Hang Rồng Bát Xát được xếp loại di tích gì và ở thôn nào? Di tích Khảo cổ; nằm ở thôn Phao Mờ, xã Cốc San. Di tích Khảo cổ Bát Xát"
 },
 {
  "id": "LC-D69",
  "chuDe": "Di sản VHPVT",
  "tieu": "Tập quán xã hội",
  "diaBan": "Tày",
  "q": "Nghi lễ nào của người Tày ở Bảo Thắng có tên là Lễ cúng mỏ và nó được tổ chức ở đâu?",
  "a": "Đó là Tập quán xã hội và tín ngưỡng cúng Lùng Pàn (Lễ cúng mỏ) của người Tày, phân bố tại xã Xuân Quang, Phố Lu, Thái Niên.",
  "tim": "Nghi lễ nào của người Tày ở Bảo Thắng có tên là Lễ cúng mỏ và nó được tổ chức ở đâu? Tên di sản cúng mỏ (Lùng Pàn) của người Tày Bảo Thắng? Đó là Tập quán xã hội và tín ngưỡng cúng Lùng Pàn (Lễ cúng mỏ) của người Tày, phân bố tại xã Xuân Quang, Phố Lu, Thái Niên. Di sản VHPVT Tập quán xã hội Tày"
 },
 {
  "id": "LC-D70",
  "chuDe": "Di tích",
  "tieu": "Lịch sử",
  "diaBan": "Bảo Thắng",
  "q": "Địa điểm Chiến thắng Đồi Cao, Đồi Khỉ (Di tích cấp Quốc gia số 20) nằm chính xác ở thôn nào của xã Gia Phú, huyện Bảo Thắng?",
  "a": "Di tích nằm ở thôn Làng Hẻo, xã Gia Phú.",
  "tim": "Địa điểm Chiến thắng Đồi Cao, Đồi Khỉ (Di tích cấp Quốc gia số 20) nằm chính xác ở thôn nào của xã Gia Phú, huyện Bảo Thắng? Vị trí chính xác của di tích Chiến thắng Đồi Cao, Đồi Khỉ? Di tích nằm ở thôn Làng Hẻo, xã Gia Phú. Di tích Lịch sử Bảo Thắng"
 },
 {
  "id": "LC-D71",
  "chuDe": "Di sản VHPVT",
  "tieu": "Nghề thủ công",
  "diaBan": "Lô Lô",
  "q": "Nghề thủ công nào của người Lô Lô (Di sản số 30) được công nhận là Di sản VHPVT Quốc gia?",
  "a": "Đó là Nghề dệt thổ cẩm của người Lô Lô ở Mường Khương.",
  "tim": "Nghề thủ công nào của người Lô Lô (Di sản số 30) được công nhận là Di sản VHPVT Quốc gia? Nghề dệt thổ cẩm có phải là di sản quốc gia của người Lô Lô không? Đó là Nghề dệt thổ cẩm của người Lô Lô ở Mường Khương. Di sản VHPVT Nghề thủ công Lô Lô"
 },
 {
  "id": "LC-D72",
  "chuDe": "Di tích",
  "tieu": "Kiến trúc",
  "diaBan": "Bát Xát",
  "q": "Đền Vạn Bàn (Di tích cấp tỉnh số 175) ở Bát Xát nằm ở thôn nào, xã Bản Vược?",
  "a": "Nằm ở thôn Bản Vạn, xã Bản Vược.",
  "tim": "Đền Vạn Bàn (Di tích cấp tỉnh số 175) ở Bát Xát nằm ở thôn nào, xã Bản Vược? Đền Vạn Bàn cấp tỉnh nằm ở thôn nào của Bản Vược? Nằm ở thôn Bản Vạn, xã Bản Vược. Di tích Kiến trúc Bát Xát"
 },
 {
  "id": "LC-D73",
  "chuDe": "Di sản VHPVT",
  "tieu": "Tín ngưỡng",
  "diaBan": "Tày Bát Xát",
  "q": "Di sản Tập quán xã hội và tín ngưỡng cúng Than Khinh của người Tày ở Bát Xát (Di sản số 21) có ý nghĩa là gì?",
  "a": "Đây là nghi lễ cúng vía ruộng của người Tày (cúng Thổ địa), thuộc loại hình Tập quán xã hội và tín ngưỡng.",
  "tim": "Di sản Tập quán xã hội và tín ngưỡng cúng Than Khinh của người Tày ở Bát Xát (Di sản số 21) có ý nghĩa là gì? Cúng Than Khinh người Tày Bát Xát là nghi lễ cúng gì? Đây là nghi lễ cúng vía ruộng của người Tày (cúng Thổ địa), thuộc loại hình Tập quán xã hội và tín ngưỡng. Di sản VHPVT Tín ngưỡng Tày Bát Xát"
 },
 {
  "id": "LC-D74",
  "chuDe": "Di tích",
  "tieu": "Lịch sử",
  "diaBan": "Bắc Hà",
  "q": "Di tích lịch sử Đền Gia Cốc (Di tích cấp tỉnh số 181) nằm ở thôn và xã nào của huyện Bắc Hà?",
  "a": "Nằm ở thôn Bản Gia Cốc, xã Tà Chải.",
  "tim": "Di tích lịch sử Đền Gia Cốc (Di tích cấp tỉnh số 181) nằm ở thôn và xã nào của huyện Bắc Hà? Đền Gia Cốc ở Bắc Hà nằm ở xã nào? Nằm ở thôn Bản Gia Cốc, xã Tà Chải. Di tích Lịch sử Bắc Hà"
 },
 {
  "id": "LC-D75",
  "chuDe": "Di sản VHPVT",
  "tieu": "Ngữ văn dân gian",
  "diaBan": "Tày",
  "q": "Di sản Hạn Khuống (múa vòng) của người Tày ở Lào Cai thuộc loại hình Di sản VHPVT nào?",
  "a": "Thuộc loại hình Ngữ văn dân gian.",
  "tim": "Di sản Hạn Khuống (múa vòng) của người Tày ở Lào Cai thuộc loại hình Di sản VHPVT nào? Loại hình di sản của Hạn Khuống (múa vòng) người Tày là gì? Thuộc loại hình Ngữ văn dân gian. Di sản VHPVT Ngữ văn dân gian Tày"
 },
 {
  "id": "LC-021",
  "chuDe": "Điều kiện tự nhiên Lào Cai",
  "tieu": "Vị trí địa lý",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Tỉnh Lào Cai (mới) được thành lập trên cơ sở hợp nhất những tỉnh nào?",
  "a": "Trên cơ sở hợp nhất hai tỉnh Lào Cai và Yên Bái theo Nghị quyết 202/2025/QH15.",
  "tim": "Tỉnh Lào Cai (mới) được thành lập trên cơ sở hợp nhất những tỉnh nào? Lào Cai mới được hình thành từ những tỉnh nào?; Việc hợp nhất tỉnh Lào Cai được thực hiện trên cơ sở nào? Trên cơ sở hợp nhất hai tỉnh Lào Cai và Yên Bái theo Nghị quyết 202/2025/QH15. vị, trí, địa, lý Điều kiện tự nhiên Lào Cai Vị trí địa lý Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-022",
  "chuDe": "Điều kiện tự nhiên Lào Cai",
  "tieu": "Vị trí địa lý",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Diện tích tự nhiên của tỉnh Lào Cai (mới) là bao nhiêu km²?",
  "a": "13.256,92 km².",
  "tim": "Diện tích tự nhiên của tỉnh Lào Cai (mới) là bao nhiêu km²? Diện tích tự nhiên của Lào Cai là bao nhiêu?; Lào Cai rộng khoảng bao nhiêu km2? 13.256,92 km². vị, trí, địa, lý Điều kiện tự nhiên Lào Cai Vị trí địa lý Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-023",
  "chuDe": "Điều kiện tự nhiên Lào Cai",
  "tieu": "Vị trí địa lý",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Quy mô dân số tỉnh Lào Cai (mới) khoảng bao nhiêu người?",
  "a": "Khoảng 1.778.785 người.",
  "tim": "Quy mô dân số tỉnh Lào Cai (mới) khoảng bao nhiêu người? Dân số tỉnh Lào Cai hiện nay khoảng bao nhiêu người?; Quy mô dân cư Lào Cai mới là bao nhiêu? Khoảng 1.778.785 người. vị, trí, địa, lý Điều kiện tự nhiên Lào Cai Vị trí địa lý Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-024",
  "chuDe": "Điều kiện tự nhiên Lào Cai",
  "tieu": "Vị trí địa lý",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Sau hợp nhất, Lào Cai có bao nhiêu đơn vị hành chính cấp xã?",
  "a": "99 đơn vị hành chính cấp xã (89 xã và 10 phường).",
  "tim": "Sau hợp nhất, Lào Cai có bao nhiêu đơn vị hành chính cấp xã? Lào Cai có bao nhiêu xã, phường sau sáp nhập?; Số đơn vị hành chính cấp xã của Lào Cai mới là bao nhiêu? 99 đơn vị hành chính cấp xã (89 xã và 10 phường). vị, trí, địa, lý Điều kiện tự nhiên Lào Cai Vị trí địa lý Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-025",
  "chuDe": "Điều kiện tự nhiên Lào Cai",
  "tieu": "Vị trí địa lý",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Lào Cai thuộc vùng địa lý nào của Việt Nam?",
  "a": "Là tỉnh miền núi biên giới thuộc vùng Tây Bắc Bộ, giáp ranh Tây Bắc – Đông Bắc.",
  "tim": "Lào Cai thuộc vùng địa lý nào của Việt Nam? Lào Cai nằm ở vùng nào của Việt Nam?; Vị trí vùng miền của Lào Cai thuộc khu vực nào? Là tỉnh miền núi biên giới thuộc vùng Tây Bắc Bộ, giáp ranh Tây Bắc – Đông Bắc. vị, trí, địa, lý Điều kiện tự nhiên Lào Cai Vị trí địa lý Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-026",
  "chuDe": "Điều kiện tự nhiên Lào Cai",
  "tieu": "Vị trí địa lý",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Các tỉnh giáp ranh với Lào Cai ở phía Đông, Tây, Nam là những tỉnh nào?",
  "a": "Phía Đông giáp Tuyên Quang và Phú Thọ; phía Tây giáp Lai Châu; phía Nam giáp Sơn La.",
  "tim": "Các tỉnh giáp ranh với Lào Cai ở phía Đông, Tây, Nam là những tỉnh nào? Lào Cai giáp những tỉnh nào?; Các tỉnh tiếp giáp với Lào Cai ở các phía là gì? Phía Đông giáp Tuyên Quang và Phú Thọ; phía Tây giáp Lai Châu; phía Nam giáp Sơn La. vị, trí, địa, lý Điều kiện tự nhiên Lào Cai Vị trí địa lý Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-027",
  "chuDe": "Điều kiện tự nhiên Lào Cai",
  "tieu": "Vị trí địa lý",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Lào Cai giáp với quốc gia nào ở phía Bắc và chiều dài đường biên giới bao nhiêu?",
  "a": "Giáp tỉnh Vân Nam (Trung Quốc) với đường biên giới dài 182,086 km.",
  "tim": "Lào Cai giáp với quốc gia nào ở phía Bắc và chiều dài đường biên giới bao nhiêu? Lào Cai giáp Trung Quốc ở đâu và dài bao nhiêu km?; Đường biên giới phía Bắc của Lào Cai dài bao nhiêu? Giáp tỉnh Vân Nam (Trung Quốc) với đường biên giới dài 182,086 km. vị, trí, địa, lý Điều kiện tự nhiên Lào Cai Vị trí địa lý Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-028",
  "chuDe": "Điều kiện tự nhiên Lào Cai",
  "tieu": "Vị trí địa lý",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Trung tâm hành chính của tỉnh Lào Cai (mới) đặt tại đâu và cách Hà Nội bao xa?",
  "a": "Đặt tại phường Yên Bái, cách trung tâm Hà Nội khoảng 155 km.",
  "tim": "Trung tâm hành chính của tỉnh Lào Cai (mới) đặt tại đâu và cách Hà Nội bao xa? Trụ sở trung tâm tỉnh Lào Cai mới đặt tại đâu?; Từ Lào Cai tới Hà Nội khoảng bao xa? Đặt tại phường Yên Bái, cách trung tâm Hà Nội khoảng 155 km. vị, trí, địa, lý Điều kiện tự nhiên Lào Cai Vị trí địa lý Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-029",
  "chuDe": "Điều kiện tự nhiên Lào Cai",
  "tieu": "Vị trí địa lý",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Vì sao Lào Cai được coi là cửa ngõ giao thương quan trọng?",
  "a": "Vì có cửa khẩu quốc tế Lào Cai nối Việt Nam với Trung Quốc và nằm trên hành lang kinh tế Côn Minh–Lào Cai–Hà Nội–Hải Phòng.",
  "tim": "Vì sao Lào Cai được coi là cửa ngõ giao thương quan trọng? Vì sao Lào Cai có vai trò cửa ngõ kinh tế?; Lào Cai quan trọng thế nào về giao thương quốc tế? Vì có cửa khẩu quốc tế Lào Cai nối Việt Nam với Trung Quốc và nằm trên hành lang kinh tế Côn Minh–Lào Cai–Hà Nội–Hải Phòng. vị, trí, địa, lý Điều kiện tự nhiên Lào Cai Vị trí địa lý Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-030",
  "chuDe": "Điều kiện tự nhiên Lào Cai",
  "tieu": "Địa hình",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Địa hình Lào Cai có đặc điểm chung như thế nào?",
  "a": "Phong phú, đa dạng với núi cao, thung lũng, cao nguyên, đồng bằng hẹp; phân hóa mạnh theo độ cao và bị chia cắt sâu.",
  "tim": "Địa hình Lào Cai có đặc điểm chung như thế nào? Địa hình tỉnh Lào Cai có dạng gì?; Đặc điểm địa hình nổi bật của Lào Cai là gì? Phong phú, đa dạng với núi cao, thung lũng, cao nguyên, đồng bằng hẹp; phân hóa mạnh theo độ cao và bị chia cắt sâu. địa, hình Điều kiện tự nhiên Lào Cai Địa hình Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-031",
  "chuDe": "Điều kiện tự nhiên Lào Cai",
  "tieu": "Địa hình",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Những dãy núi lớn nào nổi bật ở Lào Cai?",
  "a": "Dãy Hoàng Liên Sơn – Pú Luông, dãy Con Voi và dãy núi đá vôi phía Đông.",
  "tim": "Những dãy núi lớn nào nổi bật ở Lào Cai? Lào Cai có những dãy núi nào?; Các hệ núi lớn ở Lào Cai gồm những gì? Dãy Hoàng Liên Sơn – Pú Luông, dãy Con Voi và dãy núi đá vôi phía Đông. địa, hình Điều kiện tự nhiên Lào Cai Địa hình Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-032",
  "chuDe": "Điều kiện tự nhiên Lào Cai",
  "tieu": "Địa hình",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Đỉnh núi cao nhất Lào Cai là gì và cao bao nhiêu mét?",
  "a": "Đỉnh Fansipan cao 3.147,3 m, được mệnh danh là “nóc nhà Đông Dương”.",
  "tim": "Đỉnh núi cao nhất Lào Cai là gì và cao bao nhiêu mét? Núi cao nhất ở Lào Cai là núi nào?; Đỉnh Fansipan cao bao nhiêu mét? Đỉnh Fansipan cao 3.147,3 m, được mệnh danh là “nóc nhà Đông Dương”. địa, hình Điều kiện tự nhiên Lào Cai Địa hình Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-033",
  "chuDe": "Điều kiện tự nhiên Lào Cai",
  "tieu": "Địa hình",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Độ cao địa hình Lào Cai biến đổi ra sao?",
  "a": "Từ vùng núi cao trên 2.000 m đến thung lũng/cánh đồng thấp dưới 200 m.",
  "tim": "Độ cao địa hình Lào Cai biến đổi ra sao? Độ cao địa hình Lào Cai thay đổi thế nào?; Địa hình Lào Cai cao thấp ra sao theo vùng? Từ vùng núi cao trên 2.000 m đến thung lũng/cánh đồng thấp dưới 200 m. địa, hình Điều kiện tự nhiên Lào Cai Địa hình Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-034",
  "chuDe": "Điều kiện tự nhiên Lào Cai",
  "tieu": "Sông suối",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Hai con sông lớn chảy qua Lào Cai là sông nào?",
  "a": "Sông Hồng và sông Chảy, đều bắt nguồn từ Trung Quốc.",
  "tim": "Hai con sông lớn chảy qua Lào Cai là sông nào? Những con sông lớn của Lào Cai là gì?; Lào Cai có các sông chính nào chảy qua? Sông Hồng và sông Chảy, đều bắt nguồn từ Trung Quốc. sông, suối Điều kiện tự nhiên Lào Cai Sông suối Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-035",
  "chuDe": "Điều kiện tự nhiên Lào Cai",
  "tieu": "Khí hậu",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Khí hậu Lào Cai thuộc kiểu khí hậu gì?",
  "a": "Khí hậu nhiệt đới gió mùa, nhưng phân hóa theo độ cao: vùng thấp nhiệt đới, vùng cao như Sa Pa ôn đới lạnh.",
  "tim": "Khí hậu Lào Cai thuộc kiểu khí hậu gì? Kiểu khí hậu của Lào Cai là gì?; Khí hậu Lào Cai có đặc điểm gì theo độ cao? Khí hậu nhiệt đới gió mùa, nhưng phân hóa theo độ cao: vùng thấp nhiệt đới, vùng cao như Sa Pa ôn đới lạnh. khí, hậu Điều kiện tự nhiên Lào Cai Khí hậu Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-036",
  "chuDe": "Điều kiện tự nhiên Lào Cai",
  "tieu": "Khí hậu",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Nhiệt độ trung bình năm của Lào Cai khoảng bao nhiêu?",
  "a": "Khoảng 18,9–23,9°C; riêng Sa Pa khoảng 15,5°C.",
  "tim": "Nhiệt độ trung bình năm của Lào Cai khoảng bao nhiêu? Nhiệt độ trung bình năm ở Lào Cai khoảng bao nhiêu?; Sa Pa có nhiệt độ trung bình thế nào? Khoảng 18,9–23,9°C; riêng Sa Pa khoảng 15,5°C. khí, hậu Điều kiện tự nhiên Lào Cai Khí hậu Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-037",
  "chuDe": "Điều kiện tự nhiên Lào Cai",
  "tieu": "Khí hậu",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Lào Cai có mấy mùa chính và thời gian từng mùa?",
  "a": "Hai mùa: mùa lạnh từ tháng 11 đến tháng 3; mùa nóng từ tháng 5 đến tháng 10.",
  "tim": "Lào Cai có mấy mùa chính và thời gian từng mùa? Lào Cai có những mùa nào trong năm?; Thời gian mùa lạnh và mùa nóng ở Lào Cai là khi nào? Hai mùa: mùa lạnh từ tháng 11 đến tháng 3; mùa nóng từ tháng 5 đến tháng 10. khí, hậu Điều kiện tự nhiên Lào Cai Khí hậu Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-038",
  "chuDe": "Điều kiện tự nhiên Lào Cai",
  "tieu": "Khí hậu",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Lượng mưa trung bình năm của Lào Cai khoảng bao nhiêu?",
  "a": "Khoảng 1.600–1.800 mm/năm, nơi cao nhất có thể tới 2.676 mm/năm.",
  "tim": "Lượng mưa trung bình năm của Lào Cai khoảng bao nhiêu? Lào Cai mưa nhiều vào mức nào mỗi năm?; Lượng mưa trung bình năm của Lào Cai là bao nhiêu mm? Khoảng 1.600–1.800 mm/năm, nơi cao nhất có thể tới 2.676 mm/năm. khí, hậu Điều kiện tự nhiên Lào Cai Khí hậu Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-039",
  "chuDe": "Điều kiện tự nhiên Lào Cai",
  "tieu": "Tài nguyên đất",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Đất đai Lào Cai có những đặc điểm nổi bật nào?",
  "a": "Độ phì cao, đa dạng 10 nhóm đất (30 loại), thích hợp nông lâm nghiệp; có các loại đất phù sa, xám, đỏ, mùn alít…",
  "tim": "Đất đai Lào Cai có những đặc điểm nổi bật nào? Các loại đất ở Lào Cai có gì đặc biệt?; Đất đai Lào Cai gồm những nhóm đất nào? Độ phì cao, đa dạng 10 nhóm đất (30 loại), thích hợp nông lâm nghiệp; có các loại đất phù sa, xám, đỏ, mùn alít… tài, nguyên, đất Điều kiện tự nhiên Lào Cai Tài nguyên đất Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-040",
  "chuDe": "Điều kiện tự nhiên Lào Cai",
  "tieu": "Tài nguyên rừng",
  "diaBan": "Toàn tỉnh Lào Cai",
  "q": "Tỷ lệ che phủ rừng của Lào Cai khoảng bao nhiêu phần trăm?",
  "a": "Khoảng 61,5% (năm 2025), tăng so với năm 2020.",
  "tim": "Tỷ lệ che phủ rừng của Lào Cai khoảng bao nhiêu phần trăm? Rừng Lào Cai che phủ bao nhiêu phần trăm?; Tỷ lệ rừng che phủ của Lào Cai hiện nay là bao nhiêu? Khoảng 61,5% (năm 2025), tăng so với năm 2020. tài, nguyên, rừng Điều kiện tự nhiên Lào Cai Tài nguyên rừng Toàn tỉnh Lào Cai"
 },
 {
  "id": "LC-001",
  "chuDe": "Văn hóa dân tộc",
  "tieu": "Mông Suối Giàng - Trang phục",
  "diaBan": "Mông Suối Giàng (Văn Chấn)",
  "q": "Trang phục truyền thống của người phụ nữ Mông Suối Giàng có đặc điểm gì nổi bật?",
  "a": "Trang phục truyền thống của phụ nữ Mông gồm áo xẻ ngực, váy, tấm vải che phía trước váy, thắt lưng và xà cạp. Áo của người phụ nữ (tiếng Mông là so) có cổ phía trước hình chữ V, được nẹp thêm vải màu tuỳ thích; phía sau là một bức thêu hình chữ nhật được trang trí hoa văn rất hài hòa, trang nhã và gắn đồng bạc, tạo âm thanh vui nhộn cho bộ trang phục. Hai ống tay áo thường được thêu hoa văn là những đường vằn ngang với đủ màu sắc từ nách đến cửa tay. Váy phụ nữ Mông (gọi là Ta) là loại váy mở, có nhiều nếp gấp, rộng, khi xòe ra có hình tròn như bông hoa. Phần cạp váy được khâu xếp lại cho vừa một vòng bụng và có hai dây để buộc. Trên nền váy chàm, hoa văn được thêu, in hoa và ghép vải hoa thật ấn tượng và độc đáo. Phần thêu hoa văn được thực hiện ở nửa dưới của váy. Đây là nơi hoa văn tập trung nhiều nhất làm nổi bật chiếc áo của người Mông.",
  "tim": "Trang phục truyền thống của người phụ nữ Mông Suối Giàng có đặc điểm gì nổi bật? Người Phụ nữ Mông Suối Giàng mặc trang phục như thế nào?; Hoa văn Mông Suối Giàng có gì đặc trưng? Trang phục truyền thống của phụ nữ Mông gồm áo xẻ ngực, váy, tấm vải che phía trước váy, thắt lưng và xà cạp. Áo của người phụ nữ (tiếng Mông là so) có cổ phía trước hình chữ V, được nẹp thêm vải màu tuỳ thích; phía sau là một bức thêu hình chữ nhật được trang trí hoa văn rất hài hòa, trang nhã và gắn đồng bạc, tạo âm thanh vui nhộn cho bộ trang phục. Hai ống tay áo thường được thêu hoa văn là những đường vằn ngang với đủ màu sắc từ nách đến cửa tay. Váy phụ nữ Mông (gọi là Ta) là loại váy mở, có nhiều nếp gấp, rộng, khi xòe ra có hình tròn như bông hoa. Phần cạp váy được khâu xếp lại cho vừa một vòng bụng và có hai dây để buộc. Trên nền váy chàm, hoa văn được thêu, in hoa và ghép vải hoa thật ấn tượng và độc đáo. Phần thêu hoa văn được thực hiện ở nửa dưới của váy. Đây là nơi hoa văn tập trung nhiều nhất làm nổi bật chiếc áo của người Mông. trang phục, hoa văn, Mông Suối Giàng Văn hóa dân tộc Mông Suối Giàng - Trang phục Mông Suối Giàng (Văn Chấn)"
 },
 {
  "id": "LC-002",
  "chuDe": "Văn hóa dân tộc",
  "tieu": "Mông Suối Giàng - Trang phục",
  "diaBan": "Mông Suối Giàng (Văn Chấn)",
  "q": "Trang phục truyền thống của nam giới người Mông Suối Giàng có đặc điểm gì nổi bật?",
  "a": "Áo ngắn đến thắt lưng, cổ áo có một cánh kéo dài sang bên nách trái và có một đường viền hoa văn trang trí. Khi chưa có người yêu thì mẹ và chị sẽ là người làm chiếc áo cho người con trai Mông. Khi người con trai Mông có người yêu thì người phụ nữ đó sẽ làm những hoa văn trang trí ở viền cổ và trên cánh tay để tặng cho người mình yêu. Lúc chiếc áo hoàn thành với đầy đủ hoa văn trang trí thì cũng là lúc hai người sẽ thành vợ thành chồng. Con trai dân tộc Mông mặc quần màu đen, ống rất rộng để có thể leo đồi, núi và múa khèn dễ dàng. Trong trang phục của nam giới người Mông còn có chiếc thắt lưng (còn gọi là lăng dua la) với nhiều ý nghĩa khác nhau. Người con trai dân tộc Mông lúc ở nhà hay đi chơi hội thì thể hiện là có hay chưa có người yêu bằng hai chiếc thắt lưng xanh và đỏ. Nếu đeo một thắt lưng xanh thì tức là người con trai Mông mới chỉ có một mình, còn thắt cả hai thắt lưng xanh và đỏ thì có nghĩa là người này đã có đôi có cặp”.",
  "tim": "Trang phục truyền thống của nam giới người Mông Suối Giàng có đặc điểm gì nổi bật? Nam giới người Mông Suối Giàng mặc trang phục như thế nào?; Áo ngắn đến thắt lưng, cổ áo có một cánh kéo dài sang bên nách trái và có một đường viền hoa văn trang trí. Khi chưa có người yêu thì mẹ và chị sẽ là người làm chiếc áo cho người con trai Mông. Khi người con trai Mông có người yêu thì người phụ nữ đó sẽ làm những hoa văn trang trí ở viền cổ và trên cánh tay để tặng cho người mình yêu. Lúc chiếc áo hoàn thành với đầy đủ hoa văn trang trí thì cũng là lúc hai người sẽ thành vợ thành chồng. Con trai dân tộc Mông mặc quần màu đen, ống rất rộng để có thể leo đồi, núi và múa khèn dễ dàng. Trong trang phục của nam giới người Mông còn có chiếc thắt lưng (còn gọi là lăng dua la) với nhiều ý nghĩa khác nhau. Người con trai dân tộc Mông lúc ở nhà hay đi chơi hội thì thể hiện là có hay chưa có người yêu bằng hai chiếc thắt lưng xanh và đỏ. Nếu đeo một thắt lưng xanh thì tức là người con trai Mông mới chỉ có một mình, còn thắt cả hai thắt lưng xanh và đỏ thì có nghĩa là người này đã có đôi có cặp”. trang phục, hoa văn, Mông Suối Giàng Văn hóa dân tộc Mông Suối Giàng - Trang phục Mông Suối Giàng (Văn Chấn)"
 },
 {
  "id": "LC-003",
  "chuDe": "Văn hóa dân tộc",
  "tieu": "Mông Suối Giàng - Trang sức",
  "diaBan": "Mông Suối Giàng (Văn Chấn)",
  "q": "Trang sức",
  "a": "Trang sức thì có vòng tai, vòng cổ, vòng tay bằng bạc ( hoặc bằng nhôm ). Vòng tai là 1 miếng mỏng có chạm khắc hoa văn, vòng cổ thì ở chỗ khuy buộc dây cũng chạm khắc hoa văn.",
  "tim": "Trang sức Phụ nữ Mông có trang sức gì Trang sức thì có vòng tai, vòng cổ, vòng tay bằng bạc ( hoặc bằng nhôm ). Vòng tai là 1 miếng mỏng có chạm khắc hoa văn, vòng cổ thì ở chỗ khuy buộc dây cũng chạm khắc hoa văn. Trang phục, trang sức Văn hóa dân tộc Mông Suối Giàng - Trang sức Mông Suối Giàng (Văn Chấn)"
 },
 {
  "id": "LC-004",
  "chuDe": "Văn hóa dân tộc",
  "tieu": "Mông Suối Giàng - Trang phục",
  "diaBan": "Mông Suối Giàng (Văn Chấn)",
  "q": "Trang phục phụ nữ Mông có họa tiết gì đặc biệt",
  "a": "Hoa văn (tiếng Mông gọi là pàng tau) trong trang phục của người Mông hoa chủ yếu là hoa văn hình học như hình chữ nhật, hình vuông, hình thoi, hình xoáy ốc.... Những mô típ hoa văn được hình thành trên cơ sở sợi ngang của kỹ thuật dệt trên khung cửi và sau này được lặp lại trong kỹ thuật thêu.",
  "tim": "Trang phục phụ nữ Mông có họa tiết gì đặc biệt Họa tiết trên váy áo người Mông Hoa văn (tiếng Mông gọi là pàng tau) trong trang phục của người Mông hoa chủ yếu là hoa văn hình học như hình chữ nhật, hình vuông, hình thoi, hình xoáy ốc.... Những mô típ hoa văn được hình thành trên cơ sở sợi ngang của kỹ thuật dệt trên khung cửi và sau này được lặp lại trong kỹ thuật thêu. Trang phục, trang sức Văn hóa dân tộc Mông Suối Giàng - Trang phục Mông Suối Giàng (Văn Chấn)"
 },
 {
  "id": "LC-005",
  "chuDe": "Văn hóa dân tộc",
  "tieu": "Mông Suối Giàng - Lễ hội",
  "diaBan": "Mông Suối Giàng (Văn Chấn)",
  "q": "Người Mông Suối Giàng có những Lễ hội truyền thống gì gì",
  "a": "Lễ hội Gầu Tào là lễ hội lớn nhất và có quy mô cộng đồng duy nhất của người Mông Suối Giàng. Ngoài ra còn có lễ cúng cây chè tổ ( Lễ hội tôn vinh cây chè tổ ) và hội xuân",
  "tim": "Người Mông Suối Giàng có những Lễ hội truyền thống gì gì Kể tên các lễ hội truyền thống của người Mông Suối Giàng. Lễ hội Gầu Tào là lễ hội lớn nhất và có quy mô cộng đồng duy nhất của người Mông Suối Giàng. Ngoài ra còn có lễ cúng cây chè tổ ( Lễ hội tôn vinh cây chè tổ ) và hội xuân Lễ hội Văn hóa dân tộc Mông Suối Giàng - Lễ hội Mông Suối Giàng (Văn Chấn)"
 },
 {
  "id": "LC-006",
  "chuDe": "Văn hóa dân tộc",
  "tieu": "Mông Suối Giàng - Ẩm thực",
  "diaBan": "Mông Suối Giàng (Văn Chấn)",
  "q": "Những món ăn truyền thống của người Mông Suối Giàng vào dịp lễ Tết là gì?",
  "a": "Bánh dày, thịt gà đồi, thịt trâu sấy, lợn cắp nách, nấu cơm nếp, các món rau rừng và rượu sắn là các món ăn đặc trung của người Mông Suối Giàng vào các dịp lễ tết",
  "tim": "Những món ăn truyền thống của người Mông Suối Giàng vào dịp lễ Tết là gì? Kể tên các món ăn đặc trưng của người Mông Suối Giàng vào dịp lễ Tết Bánh dày, thịt gà đồi, thịt trâu sấy, lợn cắp nách, nấu cơm nếp, các món rau rừng và rượu sắn là các món ăn đặc trung của người Mông Suối Giàng vào các dịp lễ tết Ẩm thực Văn hóa dân tộc Mông Suối Giàng - Ẩm thực Mông Suối Giàng (Văn Chấn)"
 },
 {
  "id": "LC-007",
  "chuDe": "Văn hóa dân tộc",
  "tieu": "Mông Suối Giàng - Ẩm thực",
  "diaBan": "Mông Suối Giàng (Văn Chấn)",
  "q": "Cách chế biến và ý nghĩa của món bánh dày ruyền thống trong ngày lễ/tết của người Mông ra sao?",
  "a": "Ðể làm ra những chiếc bánh giầy thơm,dẻo phải mất rất nhiều công đoạn,đòi hỏi người làm phải khéo léo,công phu và tỉ mỉ với những nguyên liệu chính là gạo nếp nương không bị pha tạp,hạt to đều,thơm và dẻo. Khi đã chọn được gạo ưng ý,người phụ nữ Mông mang gạo vo cho sạch rồi ngâm bằng nước ấm khoảng 12 giờ,sau đó vớt ra để ráo rồi cho vào chõ đồ. Chõ để đồ xôi làm bằng gỗ để khi xôi chín không bị mất hương thơm của nếp nương,hạt xôi dẻo mà không bị nát.Sau khi xôi chín sẽ được đưa vào cối giã ngay khi xôi còn nóng,điều này giúp cho xôi nhanh mềm,mịn hơn. Cối giã bánh giầy của người Mông được làm bằng thân cây gỗ chắc,thớ mịn,có mùi thơm và khoét rỗng ruột. Chày giã bánh cũng được làm bằng loại gỗ cứng và nặng. Trên bề mặt cối và chày được xoa một lớp dầu lạc để chống dính. Công đoạn giã bánh nhìn có vẻ đơn giản nhưng lại đòi hỏi sức khỏe và kỹ thuật giã. Khi giã xôi cần giã nhanh,dứt khoát,xôi sẽ mềm nhuyễn mà không bị dính. Ban đầu cần giã nhẹ cho xôi quyện và dính,sau đó mới dùng hết sức để giã liên tục đến khi xôi dẻo,mịn là có thể đem làm bánh được.Với người Mông,bánh giầy không chỉ là món ăn quen thuộc mà nó còn giữ vị trí đặc biệt trong đời sống tâm linh. Khi dâng bánh giầy cúng tổ tiên phải dâng 2 cái bánh. Điểm khác biệt của chiếc bánh giầy dâng cúng phải là bánh giầy không có nhân bên trong,không dùng các loại gia vị. Người Mông quan niệm: Hai cái bánh dày tròn là tượng trưng cho mặt trăng,mặt trời,là nguồn gốc sinh ra con người và muôn loài. Những tâm tư,nguyện vọng,ước muốn của con,cháu trong năm mới sẽ được gửi gắm trong chiếc bánh giầy tròn trịa và được dâng lên tổ tiên. Chiếc bánh giầy đồng thời cũng là biểu tượng cho tình yêu,sự thủy chung son sắt của trai,gái người Mông.",
  "tim": "Cách chế biến và ý nghĩa của món bánh dày ruyền thống trong ngày lễ/tết của người Mông ra sao? Quy trình làm bánh dày và vai trò tâm linh/văn hóa của nó trong các lễ hội truyền thống của người Mông là gì? Ðể làm ra những chiếc bánh giầy thơm,dẻo phải mất rất nhiều công đoạn,đòi hỏi người làm phải khéo léo,công phu và tỉ mỉ với những nguyên liệu chính là gạo nếp nương không bị pha tạp,hạt to đều,thơm và dẻo. Khi đã chọn được gạo ưng ý,người phụ nữ Mông mang gạo vo cho sạch rồi ngâm bằng nước ấm khoảng 12 giờ,sau đó vớt ra để ráo rồi cho vào chõ đồ. Chõ để đồ xôi làm bằng gỗ để khi xôi chín không bị mất hương thơm của nếp nương,hạt xôi dẻo mà không bị nát.Sau khi xôi chín sẽ được đưa vào cối giã ngay khi xôi còn nóng,điều này giúp cho xôi nhanh mềm,mịn hơn. Cối giã bánh giầy của người Mông được làm bằng thân cây gỗ chắc,thớ mịn,có mùi thơm và khoét rỗng ruột. Chày giã bánh cũng được làm bằng loại gỗ cứng và nặng. Trên bề mặt cối và chày được xoa một lớp dầu lạc để chống dính. Công đoạn giã bánh nhìn có vẻ đơn giản nhưng lại đòi hỏi sức khỏe và kỹ thuật giã. Khi giã xôi cần giã nhanh,dứt khoát,xôi sẽ mềm nhuyễn mà không bị dính. Ban đầu cần giã nhẹ cho xôi quyện và dính,sau đó mới dùng hết sức để giã liên tục đến khi xôi dẻo,mịn là có thể đem làm bánh được.Với người Mông,bánh giầy không chỉ là món ăn quen thuộc mà nó còn giữ vị trí đặc biệt trong đời sống tâm linh. Khi dâng bánh giầy cúng tổ tiên phải dâng 2 cái bánh. Điểm khác biệt của chiếc bánh giầy dâng cúng phải là bánh giầy không có nhân bên trong,không dùng các loại gia vị. Người Mông quan niệm: Hai cái bánh dày tròn là tượng trưng cho mặt trăng,mặt trời,là nguồn gốc sinh ra con người và muôn loài. Những tâm tư,nguyện vọng,ước muốn của con,cháu trong năm mới sẽ được gửi gắm trong chiếc bánh giầy tròn trịa và được dâng lên tổ tiên. Chiếc bánh giầy đồng thời cũng là biểu tượng cho tình yêu,sự thủy chung son sắt của trai,gái người Mông. Ẩm thực Văn hóa dân tộc Mông Suối Giàng - Ẩm thực Mông Suối Giàng (Văn Chấn)"
 },
 {
  "id": "LC-008",
  "chuDe": "Văn hóa dân tộc",
  "tieu": "Mông Suối Giàng - Nguồn gốc",
  "diaBan": "Mông Suối Giàng (Văn Chấn)",
  "q": "Người Mông Suối Giàng di cư từ đâu đến",
  "a": "dân tộc Mông là dân tộc thiểu số sống ở Trung Quốc (người Trung Quốc gọi là Miêu). Từ năm 1990 đến nay họ di cư từ Trung Quốc vào nước ta. Như vậy nguồn gốc của nguồi Mông ở Suối Giàng là từ Trung Quốc",
  "tim": "Người Mông Suối Giàng di cư từ đâu đến Người Mông Suối Giàng có lịch sử hình thành cộng đồng như thế nào? Người Mông Suối Giàng có nguồn gốc từ đâu? dân tộc Mông là dân tộc thiểu số sống ở Trung Quốc (người Trung Quốc gọi là Miêu). Từ năm 1990 đến nay họ di cư từ Trung Quốc vào nước ta. Như vậy nguồn gốc của nguồi Mông ở Suối Giàng là từ Trung Quốc Nguồn gốc Văn hóa dân tộc Mông Suối Giàng - Nguồn gốc Mông Suối Giàng (Văn Chấn)"
 },
 {
  "id": "LC-009",
  "chuDe": "Văn hóa dân tộc",
  "tieu": "Mông Suối Giàng - Nhà ở",
  "diaBan": "Mông Suối Giàng (Văn Chấn)",
  "q": "Nhà truyền thống của người Mông Suối Giàng có đặc điểm gì về cấu trúc và cách bố trí?",
  "a": "Cấu trúc nhà: thường làm từ gỗ và mái thấp, bố trí ít cửa sổ, chỉ có hai cửa chính. Nhà thường có một cột chính giữ nhà.Về cách bố trí, gian chính thường dùng để thờ cúng và tiếp khách, gian bên cạnh cột chính là dành cho người chủ nhà còn các gian còn lại dùng cho sinh hoạt, ăn uống, nghỉ ngơi và tích trữ lương thực",
  "tim": "Nhà truyền thống của người Mông Suối Giàng có đặc điểm gì về cấu trúc và cách bố trí? Nhà truyền thống của người Mông Suối Giàng có đặc điểm gì? Cấu trúc nhà: thường làm từ gỗ và mái thấp, bố trí ít cửa sổ, chỉ có hai cửa chính. Nhà thường có một cột chính giữ nhà.Về cách bố trí, gian chính thường dùng để thờ cúng và tiếp khách, gian bên cạnh cột chính là dành cho người chủ nhà còn các gian còn lại dùng cho sinh hoạt, ăn uống, nghỉ ngơi và tích trữ lương thực Nhà ở Văn hóa dân tộc Mông Suối Giàng - Nhà ở Mông Suối Giàng (Văn Chấn)"
 },
 {
  "id": "LC-010",
  "chuDe": "Văn hóa dân tộc",
  "tieu": "Mông Suối Giàng - Thiết chế dòng họ",
  "diaBan": "Mông Suối Giàng (Văn Chấn)",
  "q": "Người Mông tổ chức đời sống cộng đồng (bản, dòng họ) ra sao?",
  "a": "Những người có cùng huyết thống theo dọng họ cha. Những người có cùng một ma (cách thức cúng bái như nhau), được coi là người cùng họ. ). Mỗi dòng họ có cách thức cúng, vị trí để con bò, cách bày cúng (có họ bày 1 phần, có họ bày 5 phần ..., theo nguyên tắc số lẻ). Theo cách thức của người Mông, người ta giải thích số lẻ là số của ma, số để cúng. Khi hai người Mông gặp nhau, người ta không cần hỏi tổ tiên của anh là ai, chỉ cần hỏi anh cúng ma bò bày như thế nào, bày mấy phần. Nếu giống nhau, biết ngay họ là anh em ruột. Một cách nhận biết khác trong quan hệ thân thuộc là qua cúng ma buồng (cúng để cầu mong cho đàn gia súc). Buồng là nơi ở của người phụ nữ, nhưng người phụ nữ cũng là người chuyên chăm lo cho chăn nuôi. Khi cúng ma buồng, cầu mong cho đàn gia súc phát triển thì mỗi dòng họ cũng có cách cúng khác nhau.",
  "tim": "Người Mông tổ chức đời sống cộng đồng (bản, dòng họ) ra sao? Cấu trúc xã hội (làng, dòng họ) của người Mông được tổ chức như thế nào? Những người có cùng huyết thống theo dọng họ cha. Những người có cùng một ma (cách thức cúng bái như nhau), được coi là người cùng họ. ). Mỗi dòng họ có cách thức cúng, vị trí để con bò, cách bày cúng (có họ bày 1 phần, có họ bày 5 phần ..., theo nguyên tắc số lẻ). Theo cách thức của người Mông, người ta giải thích số lẻ là số của ma, số để cúng. Khi hai người Mông gặp nhau, người ta không cần hỏi tổ tiên của anh là ai, chỉ cần hỏi anh cúng ma bò bày như thế nào, bày mấy phần. Nếu giống nhau, biết ngay họ là anh em ruột. Một cách nhận biết khác trong quan hệ thân thuộc là qua cúng ma buồng (cúng để cầu mong cho đàn gia súc). Buồng là nơi ở của người phụ nữ, nhưng người phụ nữ cũng là người chuyên chăm lo cho chăn nuôi. Khi cúng ma buồng, cầu mong cho đàn gia súc phát triển thì mỗi dòng họ cũng có cách cúng khác nhau. Dòng họ Văn hóa dân tộc Mông Suối Giàng - Thiết chế dòng họ Mông Suối Giàng (Văn Chấn)"
 },
 {
  "id": "LC-011",
  "chuDe": "Văn hóa dân tộc",
  "tieu": "Mông Suối Giàng - Tổ chức dòng họ",
  "diaBan": "Mông Suối Giàng (Văn Chấn)",
  "q": "ai là người có vai trò quan trọng, có tiếng nói trong dòng học của người Mông Suối Giàng",
  "a": "Trưởng họ là người am hiểu các quy định, các bài cúng của dòng họ mình, thành thạo phong tục và cách ứng xử. Trưởng họ là người có uy tín, có hiểu biết về phong tục của dòng họ. Trưởng họ có nơi bầu, có nơi kế thừa, chưa truyền con nối, không có khuôn mẫu, tuỳ từng dòng họ vận dụng khác nhau. Vai trò của người trưởng họ chi phối hầu hết các lĩnh vực của người Mông (trong sản xuất, tang ma, cưới xin, di chuyển). Công tác tư tưởng muốn đưa chủ trương, đường lối, chính sách..., muốn giải quyết các vấn đề khúc mắc, tranh chấp dứt điểm phải chú ý đến điều này. Trưởng ban tuyên truyền, vận động mà là trưởng họ thì rất tốt. Khi giải quyết các vấn đề giữa các dòng họ, không có gì tốt hơn là các ông trưởng họ dàn xếp với nhau.",
  "tim": "ai là người có vai trò quan trọng, có tiếng nói trong dòng học của người Mông Suối Giàng Trưởng họ người Mông ở suối Giàng là người như thế nào? Trưởng họ là người am hiểu các quy định, các bài cúng của dòng họ mình, thành thạo phong tục và cách ứng xử. Trưởng họ là người có uy tín, có hiểu biết về phong tục của dòng họ. Trưởng họ có nơi bầu, có nơi kế thừa, chưa truyền con nối, không có khuôn mẫu, tuỳ từng dòng họ vận dụng khác nhau. Vai trò của người trưởng họ chi phối hầu hết các lĩnh vực của người Mông (trong sản xuất, tang ma, cưới xin, di chuyển). Công tác tư tưởng muốn đưa chủ trương, đường lối, chính sách..., muốn giải quyết các vấn đề khúc mắc, tranh chấp dứt điểm phải chú ý đến điều này. Trưởng ban tuyên truyền, vận động mà là trưởng họ thì rất tốt. Khi giải quyết các vấn đề giữa các dòng họ, không có gì tốt hơn là các ông trưởng họ dàn xếp với nhau. Trưởng họ Văn hóa dân tộc Mông Suối Giàng - Tổ chức dòng họ Mông Suối Giàng (Văn Chấn)"
 },
 {
  "id": "LC-012",
  "chuDe": "Văn hóa dân tộc",
  "tieu": "Mông Suối Giàng - Tổ chức dòng họ",
  "diaBan": "Mông Suối Giàng (Văn Chấn)",
  "q": "Thầy cúng có vai trò như thế nào trong dòng họ người Mông ở Suối Giàng",
  "a": "- Trong xã hội của người Mông, vai trò của thầy cúng cũng rất lớn. Khi tiếp xúc với xã hội người Mông, không thể không tính đến vai trò của thầy cúng, và không nên chỉ hiểu đó là vấn đề mê tín, mà cần đặt trong đặc điểm kết cấu xã hội của họ.",
  "tim": "Thầy cúng có vai trò như thế nào trong dòng họ người Mông ở Suối Giàng - Trong xã hội của người Mông, vai trò của thầy cúng cũng rất lớn. Khi tiếp xúc với xã hội người Mông, không thể không tính đến vai trò của thầy cúng, và không nên chỉ hiểu đó là vấn đề mê tín, mà cần đặt trong đặc điểm kết cấu xã hội của họ. thầy cúng Văn hóa dân tộc Mông Suối Giàng - Tổ chức dòng họ Mông Suối Giàng (Văn Chấn)"
 },
 {
  "id": "LC-013",
  "chuDe": "Văn hóa dân tộc",
  "tieu": "Mông Suối Giàng - Tổ chức dòng họ",
  "diaBan": "Mông Suối Giàng (Văn Chấn)",
  "q": "Những ai là người có vai trò quan trọng nhất trong 1 dòng họ của người Mông",
  "a": ". Đối với người Mông trưởng họ, bà cô, thầy cúng là những người có uy tín và có vai trò rất quan trọng",
  "tim": "Những ai là người có vai trò quan trọng nhất trong 1 dòng họ của người Mông . Đối với người Mông trưởng họ, bà cô, thầy cúng là những người có uy tín và có vai trò rất quan trọng giữ vai trò/ dòng họ Văn hóa dân tộc Mông Suối Giàng - Tổ chức dòng họ Mông Suối Giàng (Văn Chấn)"
 },
 {
  "id": "LC-014",
  "chuDe": "Văn hóa dân tộc",
  "tieu": "Mông Suối Giàng - Nhạc cụ",
  "diaBan": "Mông Suối Giàng (Văn Chấn)",
  "q": "Những loại nhạc cụ truyền thống của người Mông Suối Giàng là gì?",
  "a": "Các loại nhạc cụ dân tộc của người Mông ở Yên Bái bao gồm các nhạc cụ hơi như khèn, sáo, kèn lá, đàn môi và các nhạc cụ khác như trống, sênh tiền, đàn nhị.",
  "tim": "Những loại nhạc cụ truyền thống của người Mông Suối Giàng là gì? Kể tên các loại nhạc cụ dân tộc của người Mông ở Suối Giàng. Các loại nhạc cụ dân tộc của người Mông ở Yên Bái bao gồm các nhạc cụ hơi như khèn, sáo, kèn lá, đàn môi và các nhạc cụ khác như trống, sênh tiền, đàn nhị. nhạc cụ/ Văn hóa dân tộc Mông Suối Giàng - Nhạc cụ Mông Suối Giàng (Văn Chấn)"
 },
 {
  "id": "LC-015",
  "chuDe": "Văn hóa dân tộc",
  "tieu": "Mông Suối Giàng - Nhạc cụ",
  "diaBan": "Mông Suối Giàng (Văn Chấn)",
  "q": "Nêu cách chế tạo Khèn của người Mông Suối Giàng",
  "a": "Nguyên liệu làm ra cây khèn Mông chính là những cây trúc, già, trên 10 năm tuổi, phải chắc, thẳng, đều đẹp.ột cây khèn thường có 6 ống, được gộp trục lại với nhau, sau đó người thợ sẽ khéo léo đục lỗ trên mỗi ống. Khèn Mông có ba bộ phận chủ yếu. Bầu khèn được làm chủ yếu từ gỗ thông. Ống khèn được làm từ ống trúc và những chiếc lưỡi gà làm bằng đồng. Tác dụng của lười gà làm để tạo nên thứ âm thanh trầm bổng khi được lắp vào ống khèn. Rèn lưỡi gà là công đoạn khó nhất khi làm khèn. Ống dài phát ra âm trầm. Ống ngắn phát ra âm bổng.",
  "tim": "Nêu cách chế tạo Khèn của người Mông Suối Giàng Khèn được làm từ vật liệu gì/ Khèn làm bằng cách nào? Nguyên liệu làm ra cây khèn Mông chính là những cây trúc, già, trên 10 năm tuổi, phải chắc, thẳng, đều đẹp.ột cây khèn thường có 6 ống, được gộp trục lại với nhau, sau đó người thợ sẽ khéo léo đục lỗ trên mỗi ống. Khèn Mông có ba bộ phận chủ yếu. Bầu khèn được làm chủ yếu từ gỗ thông. Ống khèn được làm từ ống trúc và những chiếc lưỡi gà làm bằng đồng. Tác dụng của lười gà làm để tạo nên thứ âm thanh trầm bổng khi được lắp vào ống khèn. Rèn lưỡi gà là công đoạn khó nhất khi làm khèn. Ống dài phát ra âm trầm. Ống ngắn phát ra âm bổng. nhạc cụ/khèn mông/ tầm quan trọng Văn hóa dân tộc Mông Suối Giàng - Nhạc cụ Mông Suối Giàng (Văn Chấn)"
 },
 {
  "id": "LC-016",
  "chuDe": "Văn hóa dân tộc",
  "tieu": "Mông Suối Giàng - Nhạc cụ",
  "diaBan": "Mông Suối Giàng (Văn Chấn)",
  "q": "Khèn Mông có vai trò như thế nào trong đời sống văn hóa người Mông?",
  "a": "Khèn có mặt trong hầu hết các hình thức sinh hoạt văn hóa của đồng bào Mông, trở thành vật linh thiêng, tiếng khèn kết nối giữa trần gian và thế giới tâm linh, là vật trung gian để con người trao đổi tâm tư, tình cảm. Khèn có mặt trong hội xuân, là vật bất ly thân của các chàng trai người Mông. Khèn trong lễ cúng thần linh là vật kết nối giữa hai thế giới thực và tâm linh. Trong đời sống tình cảm, cây khèn và âm thanh du dương từ khèn là công cụ quan trọng để các chàng trai tỏ tình với cô gái.",
  "tim": "Khèn Mông có vai trò như thế nào trong đời sống văn hóa người Mông? Chức năng và ý nghĩa của Kèn Mông trong các sinh hoạt văn hóa, nghi lễ của đồng bào Mông là gì?/ Khèn có mặt trong hầu hết các hình thức sinh hoạt văn hóa của đồng bào Mông, trở thành vật linh thiêng, tiếng khèn kết nối giữa trần gian và thế giới tâm linh, là vật trung gian để con người trao đổi tâm tư, tình cảm. Khèn có mặt trong hội xuân, là vật bất ly thân của các chàng trai người Mông. Khèn trong lễ cúng thần linh là vật kết nối giữa hai thế giới thực và tâm linh. Trong đời sống tình cảm, cây khèn và âm thanh du dương từ khèn là công cụ quan trọng để các chàng trai tỏ tình với cô gái. nhạc cụ/khèn mông/ cách làm Văn hóa dân tộc Mông Suối Giàng - Nhạc cụ Mông Suối Giàng (Văn Chấn)"
 },
 {
  "id": "LC-017",
  "chuDe": "Văn hóa dân tộc",
  "tieu": "Mông Suối Giàng - Nhạc cụ",
  "diaBan": "Mông Suối Giàng (Văn Chấn)",
  "q": "Ai là người sử dụng khèn mông",
  "a": "Múa khèn chỉ có nam giới thực hiện.",
  "tim": "Ai là người sử dụng khèn mông Những người nào thường thực hiện các điệu múa/nghi lễ bằng kèn Mông? Múa khèn chỉ có nam giới thực hiện. nhạc cụ/khèn mông/ cách làm Văn hóa dân tộc Mông Suối Giàng - Nhạc cụ Mông Suối Giàng (Văn Chấn)"
 },
 {
  "id": "LC-018",
  "chuDe": "Văn hóa dân tộc",
  "tieu": "Mông Suối Giàng - Nhạc cụ",
  "diaBan": "Mông Suối Giàng (Văn Chấn)",
  "q": "Nghệ thuật khèn của người Mông được công nhận là Di sản văn hóa phi vật thể quốc gia vào thời gian nào?",
  "a": "nghệ thuật khèn của người Mông ở các huyện Mù Cang Chải, Trạm Tấu và Văn Chấn, tỉnh Yên Bái đã được công nhận là di sản cấp quốc gia vào năm 2023",
  "tim": "Nghệ thuật khèn của người Mông được công nhận là Di sản văn hóa phi vật thể quốc gia vào thời gian nào? nghệ thuật khèn của người Mông ở các huyện Mù Cang Chải, Trạm Tấu và Văn Chấn, tỉnh Yên Bái đã được công nhận là di sản cấp quốc gia vào năm 2023 Khèn mông/ di sản Văn hóa dân tộc Mông Suối Giàng - Nhạc cụ Mông Suối Giàng (Văn Chấn)"
 }
];

const DON_VI_XA_PHUONG = [
 {
  "ten": "Phường Nghĩa Lộ",
  "loai": "phường",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của phường Tân An, phường Pú Trạng, xã Nghĩa An thuộc thị xã Nghĩa Lộ và xã Nghĩa Sơn thuộc huyện Văn Chấn, tỉnh Yên Bái hiện nay thành phường Nghĩa Lộ.",
  "dienTich": "29,88 km²",
  "danSo": "18.712 người",
  "giap": "Phường Nghĩa Lộ giáp xã Trạm Tấu, xã Gia Hội, xã Liên Sơn, phường Trung Tâm, phường Cầu Thia.",
  "lanhDao": [
   {
    "ten": "Lương Mạnh Hà",
    "chucVu": "Bí thư Đảng ủy phường",
    "truSo": "Đảng ủy",
    "diaChi": "Đường An Hòa, tổ 1, phường Nghĩa Lộ, tỉnh Lào Cai"
   },
   {
    "ten": "Lò Thị Ánh Nguyệt",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Đường An Hòa, tổ 1, phường Nghĩa Lộ, tỉnh Lào Cai"
   },
   {
    "ten": "Mai Tiến Dũng",
    "chucVu": "Phó Bí thư, Chủ tịch UBND phường",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Đường An Hòa, tổ 1, phường Nghĩa Lộ, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Phường Trung Tâm",
  "loai": "phường",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Phù Nham, xã Nghĩa Lợi, xã Nghĩa Lộ và phường Trung Tâm thuộc thị xã Nghĩa Lộ, tỉnh Yên Bái hiện nay thành phường Trung Tâm.",
  "dienTich": "43,15 km²",
  "danSo": "26.888 người",
  "giap": "Phường Trung Tâm giáp xã Liên Sơn, xã Sơn Lương, xã Văn Chấn, xã Phình Hồ, phường Cầu Thia, phường Nghĩa Lộ.",
  "lanhDao": [
   {
    "ten": "Đỗ Thị Thanh Nga",
    "chucVu": "Bí thư Đảng ủy phường",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn 4, phường Trung tâm, tỉnh Lào Cai"
   },
   {
    "ten": "Chu Quốc Hoàng",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Tổ 11, phường Trung Tâm, tỉnh Lào Cai"
   },
   {
    "ten": "Đinh Văn Trường",
    "chucVu": "Phó Bí thư, Chủ tịch UBND phường",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": ""
   }
  ]
 },
 {
  "ten": "Phường Cầu Thia",
  "loai": "phường",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Thanh Lương, xã Thạch Lương, xã Phúc Sơn, xã Hạnh Sơn và phường Cầu Thia thuộc thị xã Nghĩa Lộ, tỉnh Yên Bái hiện nay thành phường Cầu Thia.",
  "dienTich": "31,84 km²",
  "danSo": "25.234 người",
  "giap": "Phường Cầu Thia giáp xã Phình Hồ, xã Trạm Tấu, phường Nghĩa Lộ, phường Trung Tâm.",
  "lanhDao": [
   {
    "ten": "Mạc Văn Khải",
    "chucVu": "Bí thư Đảng ủy phường",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Đình Cại; phường Cầu Thia, tỉnh Lào Cai"
   },
   {
    "ten": "Đặng Tuấn Hùng",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Đình Cại; phường Cầu Thia, tỉnh Lào Cai"
   },
   {
    "ten": "Hoàng Thị Lý",
    "chucVu": "Phó Bí thư, Chủ tịch UBND phường",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Đình Cại; phường Cầu Thia, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Phường Văn Phú",
  "loai": "phường",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Văn Phú, xã Tân Thịnh, phường Yên Thịnh thuộc thành phố Yên Bái và xã Phú Thịnh thuộc huyện Yên Bình, tỉnh Yên Bái hiện nay thành phường Văn Phú.",
  "dienTich": "51,46 km²",
  "danSo": "26.573 người",
  "giap": "Phường Văn Phú giáp xã Yên Bình, phường Âu Lâu, phường Yên Bái, phường Nam Cường; tỉnh Phú Thọ.",
  "lanhDao": [
   {
    "ten": "Đỗ Văn Nghị",
    "chucVu": "Bí thư Đảng ủy phường",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Văn Liên, Phường Văn Phú, tỉnh Lào Cai"
   },
   {
    "ten": "Phạm Thế Hòa",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Văn Liên, Phường Văn Phú, tỉnh Lào Cai"
   },
   {
    "ten": "Lê Anh Dũng",
    "chucVu": "Phó Bí thư, Chủ tịch UBND phường",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Thanh Hùng, phường Văn Phú, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Phường Yên Bái",
  "loai": "phường",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của phường Đồng Tâm, phường Yên Ninh, phường Minh Tân, phường Nguyễn Thái Học và phường Hồng Hà thuộc thành phố Yên Bái, tỉnh Yên Bái hiện nay thành phường Yên Bái.",
  "dienTich": "16,92 km²",
  "danSo": "70.391 người",
  "giap": "Phường Yên Bái giáp phường Nam Cường, phường Văn Phú, phường Âu Lâu.",
  "lanhDao": [
   {
    "ten": "Đoàn Hữu Phung",
    "chucVu": "Bí thư Đảng ủy phường",
    "truSo": "Đảng ủy",
    "diaChi": "Tổ 2 (Yên Ninh cũ), phường Yên Bái, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Hoàng Hà",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Tổ 2 (Yên Ninh cũ), phường Yên Bái, tỉnh Lào Cai"
   },
   {
    "ten": "Phùng Tiến Thanh",
    "chucVu": "Phó Bí thư, Chủ tịch UBND phường",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Tổ 2 (Yên Ninh cũ), phường Yên Bái, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Phường Nam Cường",
  "loai": "phường",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Minh Bảo, xã Tuy Lộc, phường Nam Cường thuộc thành phố Yên Bái và xã Cường Thịnh thuộc huyện Trấn Yên, tỉnh Yên Bái hiện nay thành phường Nam Cường.",
  "dienTich": "46,09 km²",
  "danSo": "17.754 người",
  "giap": "Phường Nam Cường giáp xã Quy Mông, xã Trấn Yên, xã Yên Bình, phường Văn Phú, phường Yên Bái, phường Âu Lâu.",
  "lanhDao": [
   {
    "ten": "Nguyễn Ngọc Trúc",
    "chucVu": "Bí thư Đảng ủy phường",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Thanh Niên, Phường Nam Cường, tỉnh Lào Cai"
   },
   {
    "ten": "Phạm Thị Mơ",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Tổ dân phố Nam Thọ, phường Nam Cường, tỉnh Lào Cai"
   },
   {
    "ten": "Tạ Ngọc Hoa",
    "chucVu": "Phó Bí thư, Chủ tịch UBND phường",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": ""
   }
  ]
 },
 {
  "ten": "Phường Âu Lâu",
  "loai": "phường",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Giới Phiên, xã Âu Lâu, phường Hợp Minh thuộc thành phố Yên Bái và xã Minh Quân thuộc huyện Trấn Yên, tỉnh Yên Bái hiện nay thành phường Âu Lâu.",
  "dienTich": "66,17 km²",
  "danSo": "23.245 người",
  "giap": "Phường Âu Lâu giáp xã Việt Hồng, xã Lương Thịnh, xã Quy Mông, phường Nam Cường, phường Yên Bái, phường Văn Phú; tỉnh Phú Thọ.",
  "lanhDao": [
   {
    "ten": "Trần Việt Quý",
    "chucVu": "Bí thư Đảng ủy phường",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Xóm Soi, phường Âu Lâu, tỉnh Lào Cai"
   },
   {
    "ten": "Đỗ Thị Lan Phương",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Tổ 2, Phường Âu Lâu, tỉnh Lào Cai, tỉnh Lào Cai"
   },
   {
    "ten": "Phạm Tiến Dũng",
    "chucVu": "Phó Bí thư, Chủ tịch UBND phường",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Tổ 2, Phường Âu Lâu, tỉnh Lào Cai, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Phường Cam Đường",
  "loai": "phường",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của phường Xuân Tăng, phường Pom Hán, phường Bắc Cường, phường Nam Cường, phường Bắc Lệnh, phường Bình Minh và xã Cam Đường thuộc thành phố Lào Cai, tỉnh Lào Cai hiện nay thành phường Cam Đường.",
  "dienTich": "59,9 km²",
  "danSo": "67.877 người",
  "giap": "Phường Cam Đường giáp phường Lào Cai, xã Cốc San, xã Hợp Thành, xã Gia Phú và xã Bảo Thắng.",
  "lanhDao": [
   {
    "ten": "Vũ Hùng Dũng",
    "chucVu": "Bí thư Đảng ủy phường",
    "truSo": "Đảng ủy",
    "diaChi": "Số 128 đường Hoàng Quốc Việt, phường Cam Đường, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Thuần Hưng",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Đường Nguyễn Hữu An, phường Cam Đường, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Xuân Nhẫn",
    "chucVu": "Phó Bí thư, Chủ tịch UBND phường",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Đường Nguyễn Hữu An, phường Cam Đường, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Phường Lào Cai",
  "loai": "phường",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của phường Duyên Hải, phường Cốc Lếu, phường Kim Tân, xã Vạn Hòa, phường Lào Cai thuộc thành phố Lào Cai và xã Bản Phiệt thuộc huyện Bảo Thắng, tỉnh Lào Cai hiện nay thành phường Lào Cai.",
  "dienTich": "",
  "danSo": "",
  "giap": "",
  "lanhDao": [
   {
    "ten": "Nguyễn Quốc Huy",
    "chucVu": "Bí thư Đảng ủy phường",
    "truSo": "Đảng ủy",
    "diaChi": "Số 268 đường Hoàng Liên, phường Lào Cai, tỉnh Lào Cai"
   },
   {
    "ten": "Trần Văn Thiện",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Số 591 đường Hoàng Liên, phường Lào Cai, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Văn Nhất",
    "chucVu": "Phó Bí thư, Chủ tịch UBND phường",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Số 591 đường Hoàng Liên, phường Lào Cai, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Phường Sa Pa",
  "loai": "phường",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của phường Hàm Rồng, phường Ô Quý Hồ, phường Sa Pả, phường Cầu Mây, phường Phan Si Păng và phường Sa Pa thuộc thị xã Sa Pa, tỉnh Lào Cai hiện nay thành phường Sa Pa.",
  "dienTich": "54,63 km²",
  "danSo": "22.882 người",
  "giap": "Phường Sa Pa giáp xã Ngũ Chỉ Sơn, xã Tả Phìn, xã Hợp Thành, xã Tả Van và tỉnh Lai Châu.",
  "lanhDao": [
   {
    "ten": "Tô Ngọc Liễn",
    "chucVu": "Bí thư Đảng ủy phường",
    "truSo": "Đảng ủy",
    "diaChi": "Số 08 đường Lê Hồng Phong, phường Sa Pa, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Anh Tuấn",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Số 08 đường Lê Hồng Phong, phường Sa Pa, tỉnh Lào Cai"
   },
   {
    "ten": "Cao Bá Quý",
    "chucVu": "Phó Bí thư, Chủ tịch UBND phường",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Số 091 đường Xuân Viên, phường Sa Pa, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Hưng Khánh",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Hồng Ca và xã Hưng Khánh thuộc huyện Trấn Yên, tỉnh Yên Bái hiện nay thành xã Hưng Khánh.",
  "dienTich": "",
  "danSo": "",
  "giap": "Xã Hưng Khánh giáp xã Quy Mông, xã Lương Thịnh, xã Chấn Thịnh, xã Cát Thịnh, xã Văn Chấn, xã Mỏ Vàng.",
  "lanhDao": [
   {
    "ten": "Đào Ngọc Hùng",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Lương An, xã Hưng Khánh, tỉnh Lào Cai"
   },
   {
    "ten": "Phạm Xuân Toàn",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Lương An, xã Hưng Khánh, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Tuấn Anh",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Lương An, xã Hưng Khánh, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Lương Thịnh",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Hưng Thịnh và xã Lương Thịnh thuộc huyện Trấn Yên, tỉnh Yên Bái hiện nay thành xã Lương Thịnh.",
  "dienTich": "",
  "danSo": "",
  "giap": "Xã Lương Thịnh giáp xã Quy Mông, xã Việt Hồng, xã Chấn Thịnh, xã Hưng Khánh, phường Âu Lâu.",
  "lanhDao": [
   {
    "ten": "Vũ Lê Chung Anh",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Lương Thiện, xã Lương Thịnh, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Cảnh Hiếu",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Lương Thiện, xã Lương Thịnh, tỉnh Lào Cai"
   },
   {
    "ten": "Phạm Anh Đức",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Lương Thiện, xã Lương Thịnh, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Liên Sơn",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Sơn A, thị trấn Nông trường Liên Sơn thuộc huyện Văn Chấn và xã Nghĩa Phúc thuộc thị xã Nghĩa Lộ, tỉnh Yên Bái hiện nay thành xã Liên Sơn.",
  "dienTich": "23,58 km²",
  "danSo": "13.315 người",
  "giap": "Xã Liên Sơn giáp xã Gia Hội, xã Sơn Lương, phường Trung Tâm, phường Nghĩa Lộ.",
  "lanhDao": [
   {
    "ten": "Vũ Đức Trung",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Ả Hạ, xã Liên Sơn, tỉnh Lào Cai"
   },
   {
    "ten": "Tống Minh Hải",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Bản Viềng, xã Liên Sơn, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Thanh Xuân",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Bản Viềng, xã Liên Sơn, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Trấn Yên",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Báo Đáp, xã Tân Đồng, xã Thành Thịnh, xã Hòa Cuông, xã Minh Quán và thị trấn Cổ Phúc thuộc huyện Trấn Yên, tỉnh Yên Bái hiện nay thành xã Trấn Yên.",
  "dienTich": "110,72 km²",
  "danSo": "29.258 người",
  "giap": "Xã Trấn Yên giáp xã Quy Mông, xã Xuân Ái, xã Mậu A, xã Bảo Ái, xã Yên Bình, phường Nam Cường.",
  "lanhDao": [
   {
    "ten": "Trần Anh Tuấn",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Tổ 3, xã Trấn Yên, tỉnh Lào Cai"
   },
   {
    "ten": "Lê Tiến Mạnh",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Tổ 6, xã Trấn Yên, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Thúc Mạnh",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Tổ 6, xã Trấn Yên, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Châu Quế",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Châu Quế Thượng và xã Châu Quế Hạ thuộc huyện Văn Yên, tỉnh Yên Bái hiện nay thành xã Châu Quế.",
  "dienTich": "162,65 km²",
  "danSo": "13.457 người",
  "giap": "Xã Châu Quế giáp xã Lâm Giang, xã Đông Cuông, xã Phong Dụ Hạ, xã Chiềng Ken, xã Bảo Hà.",
  "lanhDao": [
   {
    "ten": "Phạm Trung Kiên",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Ngọc Châu, xã Châu Quế, tỉnh Lào Cai"
   },
   {
    "ten": "Vũ Đức Thuận",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Ngọc Châu, xã Châu Quế, tỉnh Lào Cai"
   },
   {
    "ten": "Lê Quang Đạo",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Ngọc Châu, xã Châu Quế, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Đông Cuông",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Quang Minh, xã An Bình, xã Đông An và xã Đông Cuông thuộc huyện Văn Yên, tỉnh Yên Bái hiện nay thành xã Đông Cuông.",
  "dienTich": "146,30 km²",
  "danSo": "21.938 người",
  "giap": "Xã Đông Cuông giáp xã Khánh Hòa, xã Phúc Lợi, xã Mậu A, xã Tân Hợp, xã Phong Dụ Hạ, xã Châu Quế, xã Lâm Giang.",
  "lanhDao": [
   {
    "ten": "Hoàng Việt Hóa",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Trung Tâm, xã Đông Cuông, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Thượng Phi",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Trung Tâm, xã Đông Cuông, tỉnh Lào Cai"
   },
   {
    "ten": "Lê Thành Hùng",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Trung Tâm, xã Đông Cuông, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Lâm Giang",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Lang Thíp và xã Lâm Giang thuộc huyện Văn Yên, tỉnh Yên Bái hiện nay thành xã Lâm Giang.",
  "dienTich": "179,48 km²",
  "danSo": "16.452 người",
  "giap": "Xã Lâm Giang giáp xã Khánh Hòa, xã Đông Cuông, xã Châu Quế, xã Bảo Hà, xã Bảo Yên, xã Phúc Khánh.",
  "lanhDao": [
   {
    "ten": "Nguyễn Anh Tiến",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Bãi Khay, xã Lâm Giang, tỉnh Lào Cai"
   },
   {
    "ten": "Cao Mạnh Khởi",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Bãi Khay, xã Lâm Giang, tỉnh Lào Cai"
   },
   {
    "ten": "Ngô Quyết Chiến",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Bãi Khay, xã Lâm Giang, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Mỏ Vàng",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã An Lương thuộc huyện Văn Chấn và xã Mỏ Vàng thuộc huyện Văn Yên, tỉnh Yên Bái hiện nay thành xã Mỏ Vàng.",
  "dienTich": "167,55 km²",
  "danSo": "10.043 người",
  "giap": "Xã Mỏ Vàng giáp xã Xuân Ái, xã Quy Mông, xã Hưng Khánh, xã Văn Chấn, xã Sơn Lương, xã Tân Hợp.",
  "lanhDao": [
   {
    "ten": "Triệu Tòn Triệu",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Trung Tâm, xã Mỏ Vàng, tỉnh Lào Cai"
   },
   {
    "ten": "Hà Đình Thư",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Trung Tâm, xã Mỏ Vàng, tỉnh Lào Cai"
   },
   {
    "ten": "Đỗ Cao Quyền",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Trung Tâm, xã Mỏ Vàng, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Phong Dụ Thượng",
  "loai": "xã",
  "moTa": "",
  "dienTich": "",
  "danSo": "",
  "giap": "",
  "lanhDao": [
   {
    "ten": "Lương Trung Dũng",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thông Làng Chạng, xã Phong Dụ Thượng, tỉnh Lào Cai"
   },
   {
    "ten": "Lò Văn Mạnh",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thông Làng Chạng, xã Phong Dụ Thượng, tỉnh Lào Cai"
   },
   {
    "ten": "Lương Văn Thu",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thông Làng Chạng, xã Phong Dụ Thượng, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Phong Dụ Hạ",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Xuân Tầm và xã Phong Dụ Hạ thuộc huyện Văn Yên, tỉnh Yên Bái hiện nay thành xã Phong Dụ Hạ.",
  "dienTich": "138,39 km²",
  "danSo": "8.025 người",
  "giap": "Xã Phong Dụ Hạ giáp xã Châu Quế, xã Đông Cuông, xã Tân Hợp, xã Phong Dụ Thượng, xã Chiềng Ken.",
  "lanhDao": [
   {
    "ten": "Đỗ Quang Trung",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Lắc Mường, xã Phong Dụ Hạ, tỉnh Lào Cai"
   },
   {
    "ten": "Bàn Tòn Sơn",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Lắc Mường, xã Phong Dụ Hạ, tỉnh Lào Cai"
   },
   {
    "ten": "Đỗ Văn Thành",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Lắc Mường, xã Phong Dụ Hạ, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Mậu A",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Yên Thái, xã An Thịnh, xã Mậu Đông, xã Ngòi A và thị trấn Mậu A thuộc huyện Văn Yên, tỉnh Yên Bái hiện nay thành xã Mậu A.",
  "dienTich": "144,52 km²",
  "danSo": "40.652 người",
  "giap": "Xã Mậu A giáp xã Đông Cuông, xã Phúc Lợi, xã Bảo Ái, xã Trấn Yên, xã Xuân Ái, xã Tân Hợp.",
  "lanhDao": [
   {
    "ten": "Hà Đức Anh",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Tổ dân phố số 5, xã Mậu A, tỉnh Lào Cai"
   },
   {
    "ten": "Phạm Xuân Sơn",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Tổ dân phố số 5, xã Mậu A, tỉnh Lào Cai"
   },
   {
    "ten": "Chu Chính Sơn",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Tổ dân phố số 5, xã Mậu A, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Tân Hợp",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Đại Sơn, xã Nà Hẩu và xã Tân Hợp thuộc huyện Văn Yên, tỉnh Yên Bái hiện nay thành xã Tân Hợp.",
  "dienTich": "200,45 km²",
  "danSo": "11.506 người",
  "giap": "Xã Tân Hợp giáp xã Đông Cuông, xã Mậu A, xã Xuân Ái, xã Mỏ Vàng, xã Sơn Lương, xã Phong Dụ Thượng, xã Phong Dụ Hạ.",
  "lanhDao": [
   {
    "ten": "Khổng Giang Lam",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Làng Mới, xã Tân Hợp, tỉnh Lào Cai"
   },
   {
    "ten": "Trần Sỹ Nguyên",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Làng Mới, xã Tân Hợp, tỉnh Lào Cai"
   },
   {
    "ten": "Hà Trung Kiên",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Làng Mới, xã Tân Hợp, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Xuân Ái",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Đại Phác, xã Yên Phú, xã Yên Hợp, xã Viễn Sơn và xã Xuân Ái thuộc huyện Văn Yên, tỉnh Yên Bái hiện nay thành xã Xuân Ái.",
  "dienTich": "123,93 km²",
  "danSo": "24.747 người",
  "giap": "Xã Xuân Ái giáp xã Mậu A, xã Trấn Yên, xã Quy Mông, xã Mỏ Vàng, xã Tân Hợp",
  "lanhDao": [
   {
    "ten": "Lưu Trung Kiên",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Trung Tâm, xã Xuân Ái, tỉnh Lào Cai"
   },
   {
    "ten": "Lê Huy",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Trung Tâm, xã Xuân Ái, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Thế Cường",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Trung Tâm, xã Xuân Ái, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Bảo Ái",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Cảm Ân, xã Mông Sơn, xã Tân Nguyên và xã Bảo Ái thuộc huyện Yên Bình, tỉnh Yên Bái hiện nay thành xã Bảo Ái.",
  "dienTich": "163,41 km²",
  "danSo": "24.303 người",
  "giap": "Xã Bảo Ái giáp xã Tân Lĩnh, xã Mường Lai, xã Yên Thành, xã Yên Bình, xã Trấn Yên, xã Mậu A, xã Phúc Lợi.",
  "lanhDao": [
   {
    "ten": "Nguyễn Lê Dũng",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Trung Tâm, Xã Bảo Ái, tỉnh Lào Cai"
   },
   {
    "ten": "Phan Thanh Yên",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Đoàn Kết, xã Bảo Ái, tỉnh Lào Cai"
   },
   {
    "ten": "Tạ Quang Công",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Đoàn Kết, xã Bảo Ái, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Cảm Nhân",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Xuân Long, xã Ngọc Chấn và xã Cảm Nhân thuộc huyện Yên Bình, tỉnh Yên Bái hiện nay thành xã Cảm Nhân.",
  "dienTich": "151,77 km²",
  "danSo": "17.340 người",
  "giap": "Xã Cảm Nhân giáp xã Yên Thành, xã Mường Lai; tỉnh Tuyên Quang.",
  "lanhDao": [
   {
    "ten": "Hoàng Thị Duyên",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Nà Đình, xã Cảm Nhân, tỉnh Lào Cai"
   },
   {
    "ten": "Hứa Thị Chiên",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Phạ 1, xã Cảm Nhân, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Quang Vinh",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Phạ 1, xã Cảm Nhân, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Yên Thành",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Phúc Ninh, xã Mỹ Gia, xã Xuân Lai, xã Phúc An và xã Yên Thành thuộc huyện Yên Bình, tỉnh Yên Bái hiện nay thành xã Yên Thành.",
  "dienTich": "141,32 km²",
  "danSo": "15.491 người",
  "giap": "Xã Yên Thành giáp xã Thác Bà, xã Yên Bình, xã Bảo Ái, xã Cảm Nhân; tỉnh Tuyên Quang.",
  "lanhDao": [
   {
    "ten": "Dương Trung Kiên",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Trung Tâm, xã Yên Thành, tình Lào Cai"
   },
   {
    "ten": "Trần Ngọc Đẳng",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Trung Tâm, xã Yên Thành, tình Lào Cai"
   },
   {
    "ten": "Vũ Quốc Hiếu",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Trung Tâm, xã Yên Thành, tình Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Yên Bình",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Tân Hương, xã Thịnh Hưng xã Đại Đồng và thị trấn Yên Bình thuộc huyện Yên Bình, tỉnh Yên Bái hiện nay thành xã Yên Bình.",
  "dienTich": "150,83 km²",
  "danSo": "29.373 người",
  "giap": "Xã Yên Bình giáp xã Trấn Yên, xã Bảo Ái, xã Yên Thành, xã Thác Bà, phường Nam Cường, phường Văn Phú; tỉnh Phú Thọ.",
  "lanhDao": [
   {
    "ten": "Lê Minh Đức",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn 7, xã Yên Bình, tỉnh Lào Cai"
   },
   {
    "ten": "Trần Thị Thúy Hải",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn 6, xã Yên Bình, tỉnh Lào Cai"
   },
   {
    "ten": "Bùi Ngọc Hùng",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn 6, xã Yên Bình, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Thác Bà",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Vũ Linh, xã Bạch Hà, xã Hán Đà, xã Vĩnh Kiên, xã Đại Minh và thị trấn Thác Bà thuộc huyện Yên Bình, tỉnh Yên Bái hiện nay thành xã Thác Bà.",
  "dienTich": "142,54 km²",
  "danSo": "35.122 người",
  "giap": "Xã Thác Bà giáp xã Yên Bình, xã Yên Thành; tỉnh Tuyên Quang; tỉnh Phú Thọ.",
  "lanhDao": [
   {
    "ten": "Nguyễn Ngọc Quỳnh",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Tân Lập, xã Thác Bà, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Đức Long",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Tổ 2, xã Thác Bà, tỉnh Lào Cai"
   },
   {
    "ten": "Phạm Văn Hiền",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Tổ 2, xã Thác Bà, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Văn Chấn",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Đồng Khê, xã Suối Bu, xã Suối Giàng và thị trấn Sơn Thịnh thuộc huyện Văn Chấn, tỉnh Yên Bái hiện nay thành xã Văn Chấn.",
  "dienTich": "140,24 km²",
  "danSo": "23.772 người",
  "giap": "Xã Văn Chấn giáp xã Sơn Lương, xã Mỏ Vàng, xã Hưng Khánh, xã Cát Thịnh, xã Tà Xi Láng, xã Phình Hồ, phường Trung Tâm.",
  "lanhDao": [
   {
    "ten": "Đặng Duy Hiển",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Trung Tâm, xã Văn Chấn, tỉnh Lào Cai"
   },
   {
    "ten": "Hoàng Thị Huế",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Trung Tâm, xã Văn Chấn, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Hữu Lực",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Trung Tâm, xã Văn Chấn, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Tú Lệ",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Cao Phạ thuộc huyện Mù Cang Chải và xã Tú Lệ thuộc huyện Văn Chấn, tỉnh Yên Bái hiện nay thành xã Tú Lệ.",
  "dienTich": "115,349 km²",
  "danSo": "13.301 người",
  "giap": "Xã Tú Lệ giáp xã Nậm Có, xã Gia Hội, xã Púng Luông, xã Mù Cang Chải.",
  "lanhDao": [
   {
    "ten": "Lương Văn Thư",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Pom Ban, xã Tú Lệ, tỉnh Lào Cai"
   },
   {
    "ten": "Đỗ Văn Bách",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Pom Ban, xã Tú Lệ, tỉnh Lào Cai"
   },
   {
    "ten": "Hoàng Trọng Nghĩa",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Pom Ban, xã Tú Lệ, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Gia Hội",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Nậm Búng, xã Nậm Lành và xã Gia Hội thuộc huyện Văn Chấn, tỉnh Yên Bái hiện nay thành xã Gia Hội.",
  "dienTich": "213,25 km²",
  "danSo": "14.908 người",
  "giap": "Xã Gia Hội giáp xã Trạm Tấu, xã Púng Luông, xã Tú Lệ, xã Nậm Có, xã Phong Dụ Thượng, xã Sơn Lương, xã Liên Sơn, phường Nghĩa Lộ.",
  "lanhDao": [
   {
    "ten": "Hà Đức Hải",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Nà Kè, xã Gia Hội, tỉnh Lào Cai"
   },
   {
    "ten": "Dương Thị Ngân",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Nà Kè, xã Gia Hội, tỉnh Lào Cai"
   },
   {
    "ten": "Hoàng Lê Huy",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Nà Kè, xã Gia Hội, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Nghĩa Tâm",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Bình Thuận, xã Minh An và xã Nghĩa Tâm thuộc huyện Văn Chấn, tỉnh Yên Bái hiện nay thành xã Nghĩa Tâm.",
  "dienTich": "133,10 km²",
  "danSo": "18.979 người",
  "giap": "Xã Nghĩa Tâm giáp xã Thượng Bằng La, xã Chấn Thịnh; tỉnh Phú Thọ.",
  "lanhDao": [
   {
    "ten": "Hoàng Việt",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn An Hợp, xã Nghĩa Tâm, tỉnh Lào Cai"
   },
   {
    "ten": "Lê Quang Đẳng",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Khe Chì, xã Nghĩa Tâm, tỉnh Lào Cai"
   },
   {
    "ten": "Vũ Hùng Anh",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Khe Chì, xã Nghĩa Tâm, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Sơn Lương",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Nậm Mười, xã Sùng Đô, xã Suối Quyền và xã Sơn Lương thuộc huyện Văn Chấn, tỉnh Yên Bái hiện nay thành xã Sơn Lương.",
  "dienTich": "123,77 km²",
  "danSo": "12.515 người",
  "giap": "Xã Sơn Lương giáp xã Phong Dụ Thượng, xã Tân Hợp, xã Mỏ Vàng, xã Văn Chấn, xã Liên Sơn, xã Gia Hội, phường Trung Tâm.",
  "lanhDao": [
   {
    "ten": "Trịnh Xuân Thành",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Nà La, xã Sơn Lương, tỉnh Lào Cai"
   },
   {
    "ten": "Lò Thị Thúy Nga",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Nà La, xã Sơn Lương, tỉnh Lào Cai"
   },
   {
    "ten": "Phạm Nguyên Bình",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Nà La, xã Sơn Lương, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Thượng Bằng La",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của thị trấn Nông trường Trần Phú và xã Thượng Bằng La thuộc huyện Văn Chấn, tỉnh Yên Bái hiện nay thành xã Thượng Bằng La.",
  "dienTich": "111,61 km²",
  "danSo": "14.697 người",
  "giap": "Xã Thượng Bằng La giáp xã Cát Thịnh, xã Chấn Thịnh, xã Nghĩa Tâm; tỉnh Phú Thọ; tỉnh Sơn La.",
  "lanhDao": [
   {
    "ten": "Bùi Thị Doan",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Vằm, xã Thượng Bằng La, tỉnh Lào Cai"
   },
   {
    "ten": "Hoàng Quân Đoàn",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Vằm, xã Thượng Bằng La, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Tuấn Anh",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Vằm, xã Thượng Bằng La, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Cát Thịnh",
  "loai": "xã",
  "moTa": "",
  "dienTich": "",
  "danSo": "",
  "giap": "",
  "lanhDao": [
   {
    "ten": "Nguyễn Duy Tuyên",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Ngã Ba, xã Cát Thịnh, tỉnh Lào Cai"
   },
   {
    "ten": "Hà Thị Thúy",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Ngã Ba, xã Cát Thịnh, tỉnh Lào Cai"
   },
   {
    "ten": "Hà Biên Cương",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Ngã Ba, xã Cát Thịnh, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Chấn Thịnh",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Tân Thịnh, xã Đại Lịch và xã Chấn Thịnh thuộc huyện Văn Chấn, tỉnh Yên Bái hiện nay thành xã Chấn Thịnh.",
  "dienTich": "120,54 km²",
  "danSo": "18.790 người",
  "giap": "Xã Chấn Thịnh giáp xã Nghĩa Tâm, xã Thượng Bằng La, xã Cát Thịnh, xã Hưng Khánh, xã Lương Thịnh, xã Việt Hồng; tỉnh Phú Thọ.",
  "lanhDao": [
   {
    "ten": "Phạm Thái Sơn",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Cao 2, xã Chấn Thịnh, tỉnh Lào Cai"
   },
   {
    "ten": "Hoàng Đức Hạnh",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Cao 2, xã Chấn Thịnh, tỉnh Lào Cai"
   },
   {
    "ten": "Đồng Mạnh Linh",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Cao 2, xã Chấn Thịnh, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Tà Xi Láng",
  "loai": "xã",
  "moTa": "",
  "dienTich": "",
  "danSo": "",
  "giap": "",
  "lanhDao": [
   {
    "ten": "Phạm Mạnh Tưởng",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Xá Nhù, xã Tà Xi Láng, tỉnh Lào Cai"
   },
   {
    "ten": "Trần Bình Trọng",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Xá Nhù, xã Tà Xi Láng, tỉnh Lào Cai"
   },
   {
    "ten": "Thào Hoàng Long",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Xá Nhù, xã Tà Xi Láng, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Trạm Tấu",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Pá Lau, xã Pá Hu, xã Túc Đán và xã Trạm Tấu thuộc huyện Trạm Tấu, tỉnh Yên Bái hiện nay thành xã Trạm Tấu.",
  "dienTich": "238,29 km²",
  "danSo": "11.493 người",
  "giap": "Xã Trạm Tấu giáp xã Phình Hồ, xã Hạnh Phúc, xã Púng Luông, xã Gia Hội, phường Nghĩa Lộ, phường Cầu Thia; tỉnh Sơn La.",
  "lanhDao": [
   {
    "ten": "Trịnh Văn Xuê",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Pá Lau, xã Pá Lau, tỉnh Lào Cai"
   },
   {
    "ten": "Mùa A Páo",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Pá Lau, xã Pá Lau, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Văn Hòe",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Pá Lau, xã Pá Lau, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Hạnh Phúc",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Bản Công, xã Hát Lừu, xã Xà Hồ và thị trấn Trạm Tấu thuộc huyện Trạm Tấu, tỉnh Yên Bái hiện nay thành xã Hạnh Phúc.",
  "dienTich": "193,85 km²",
  "danSo": "13.763 người",
  "giap": "Xã Hạnh Phúc giáp xã Trạm Tấu, xã Phình Hồ; tỉnh Sơn La.",
  "lanhDao": [
   {
    "ten": "Giàng A Tông",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Tổ dân phố 2, xã Hạnh Phúc, tỉnh Lào Cai"
   },
   {
    "ten": "Dương Phương Thảo",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Tổ dân phố 2, xã Hạnh Phúc, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Quang Hải",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Tổ dân phố 2, xã Hạnh Phúc, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Phình Hồ",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Làng Nhì, xã Bản Mù và xã Phình Hồ thuộc huyện Trạm Tấu, tỉnh Yên Bái hiện nay thành xã Phình Hồ.",
  "dienTich": "226,02 km²",
  "danSo": "10.957 người",
  "giap": "Xã Phình Hồ giáp xã Hạnh Phúc, xã Trạm Tấu, xã Văn Chấn, xã Tà Xi Láng, phường Cầu Thia, phường Trung Tâm; tỉnh Sơn La.",
  "lanhDao": [
   {
    "ten": "Nguyễn Thành Hưng",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Làng Nhì, xã Phình Hồ, tỉnh Lào Cai"
   },
   {
    "ten": "Giàng A Chang",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Làng Nhì, xã Phình Hồ, tỉnh Lào Cai"
   },
   {
    "ten": "Hoàng Anh Tuấn",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Làng Nhì, xã Phình Hồ, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Lục Yên",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Minh Xuân, xã Yên Thắng, xã Liễu Đô và thị trấn Yên Thế thuộc huyện Lục Yên, tỉnh Yên Bái hiện nay thành xã Lục Yên.",
  "dienTich": "79,94 km²",
  "danSo": "30.159 người",
  "giap": "Xã Lục Yên giáp xã Mường Lai, xã Tân Lĩnh, xã Lâm Thượng; tỉnh Tuyên Quang.",
  "lanhDao": [
   {
    "ten": "Đinh Khắc Yên",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Tổ 4, xã Lục Yên, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Duy Hiếu",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Tổ 4, xã Lục Yên, tỉnh Lào Cai"
   },
   {
    "ten": "Hoàng Trung Hải",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Tổ 4, xã Lục Yên, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Tân Lĩnh",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Minh Chuẩn, xã Tân Lập, xã Phan Thanh, xã Khai Trung và xã Tân Lĩnh thuộc huyện Lục Yên, tỉnh Yên Bái hiện nay thành xã Tân Lĩnh.",
  "dienTich": "147,75 km²",
  "danSo": "20.155 người",
  "giap": "Xã Tân Lĩnh giáp xã Lâm Thượng, xã Lục Yên, xã Mường Lai, xã Bảo Ái, xã Phúc Lợi, xã Khánh Hòa, xã Phúc Khánh.",
  "lanhDao": [
   {
    "ten": "Trần Tiến Hưng",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Hạ Giang, xã Tân Lĩnh, tỉnh Lào Cai"
   },
   {
    "ten": "Phan Thị Trung Kiên",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Trung Tâm, xã Tân Lĩnh, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Ngọc Sơn",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Trung Tâm, xã Tân Lĩnh, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Khánh Hòa",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Tô Mậu, xã An Lạc, xã Động Quan và xã Khánh Hòa thuộc huyện Lục Yên, tỉnh Yên Bái hiện nay thành xã Khánh Hòa.",
  "dienTich": "149,77 km²",
  "danSo": "17.589 người",
  "giap": "Xã Khánh Hòa giáp xã Tân Lĩnh, xã Phúc Lợi, xã Đông Cuông, xã Lâm Giang, xã Phúc Khánh.",
  "lanhDao": [
   {
    "ten": "Nông Thu Hà",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Trung Tâm, xã Khánh Hòa, tỉnh Lào Cai"
   },
   {
    "ten": "Lê Viết Đại",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Làng Nộc, xã Khánh Hòa, tỉnh Lào Cai"
   },
   {
    "ten": "Phùng Trung Hải",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Làng Nộc, xã Khánh Hòa, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Phúc Lợi",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Trúc Lâu, xã Trung Tâm và xã Phúc Lợi thuộc huyện Lục Yên, tỉnh Yên Bái hiện nay thành xã Phúc Lợi.",
  "dienTich": "160,71 km²",
  "danSo": "15.369 người",
  "giap": "Xã Phúc Lợi giáp xã Khánh Hòa, xã Tân Lĩnh, xã Bảo Ái, xã Mậu A, xã Đông Cuông.",
  "lanhDao": [
   {
    "ten": "Hoàng Trung Chinh",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Sài Lớn, xã Phúc Lợi, tỉnh Lào Cai"
   },
   {
    "ten": "Đào Quang Dũng",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn 3 Túc, xã Phúc Lợi, tỉnh Lào Cai"
   },
   {
    "ten": "Bùi Văn Khương",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn 3 Túc, xã Phúc Lợi, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Mường Lai",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã An Phú, xã Vĩnh Lạc, xã Minh Tiến và xã Mường Lai thuộc huyện Lục Yên, tỉnh Yên Bái hiện nay thành xã Mường Lai.",
  "dienTich": "143,84 km²",
  "danSo": "25.574 người",
  "giap": "Xã Mường Lai giáp xã Cảm Nhân, xã Bảo Ái, xã Tân Lĩnh, xã Lục Yên; tỉnh Tuyên Quang.",
  "lanhDao": [
   {
    "ten": "Hoàng Viễn",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Yên Thịnh, xã Vĩnh Lạc, tỉnh Lào Cai"
   },
   {
    "ten": "Hoàng Chí Ngàn",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Yên Thịnh, xã Vĩnh Lạc, tỉnh Lào Cai"
   },
   {
    "ten": "Dư Mạnh Cường",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Yên Thịnh, xã Vĩnh Lạc, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Lâm Thượng",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Mai Sơn, xã Khánh Thiện, xã Tân Phượng và xã Lâm Thượng thuộc huyện Lục Yên, tỉnh Yên Bái hiện nay thành xã Lâm Thượng.",
  "dienTich": "128,00 km²",
  "danSo": "19.576 người",
  "giap": "Xã Lâm Thượng giáp xã Lục Yên, xã Tân Lĩnh; xã Phúc Khánh; tỉnh Tuyên Quang.",
  "lanhDao": [
   {
    "ten": "Phạm Trung Kiên",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Sơn Trung, xã Lâm Thượng, tỉnh Lào Cai"
   },
   {
    "ten": "Đặng Thị Kim Liên",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Hin Lạn, xã Lâm Thượng, tỉnh Lào Cai"
   },
   {
    "ten": "Trần Quốc Tuấn",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Hin Lạn, xã Lâm Thượng, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Chế Tạo",
  "loai": "xã",
  "moTa": "",
  "dienTich": "",
  "danSo": "",
  "giap": "",
  "lanhDao": [
   {
    "ten": "Hảng A Ký",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Chế Tạo, xã Chế Tạo, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Mạnh Cường",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Chế Tạo, xã Chế Tạo, tỉnh Lào Cai"
   },
   {
    "ten": "Giàng A Chua",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Chế Tạo, xã Chế Tạo, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Khao Mang",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Hồ Bốn và xã Khao Mang thuộc huyện Mù Cang Chải, tỉnh Yên Bái hiện nay thành xã Khao Mang.",
  "dienTich": "120,06 km²",
  "danSo": "9.343 người",
  "giap": "Xã Khao Mang giáp xã Mù Cang Chải, xã Lao Chải, xã Nậm Xé, xã Minh Lương; tỉnh Lai Châu.",
  "lanhDao": [
   {
    "ten": "Phạm Văn Quynh",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Khao Mang, xã Khao Mang, tỉnh Lào Cai"
   },
   {
    "ten": "Hoàng Thị Hương",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Khao Mang, xã Khao Mang, tỉnh Lào Cai"
   },
   {
    "ten": "Sùng A Bình",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Khao Mang, xã Khao Mang, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Lao Chải",
  "loai": "xã",
  "moTa": "",
  "dienTich": "",
  "danSo": "",
  "giap": "",
  "lanhDao": [
   {
    "ten": "Đào Thị Thu Thủy",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Dào Xa, xã Lao Chải, tỉnh Lào Cai"
   },
   {
    "ten": "Phạm Đức Thịnh",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Dào Xa, xã Lao Chải, tỉnh Lào Cai"
   },
   {
    "ten": "Hảng Đình Thu",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Dào Xa, xã Lao Chải, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Púng Luông",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Nậm Khắt, xã La Pán Tẩn, xã Dế Xu Phình và xã Púng Luông thuộc huyện Mù Cang Chải, tỉnh Yên Bái hiện nay thành xã Púng Luông.",
  "dienTich": "253,24 km²",
  "danSo": "19.516 người",
  "giap": "Xã Púng Luông giáp xã Chế Tạo, xã Lao Chải, xã Mù Cang Chải, xã Tú Lệ, xã Gia Hội, xã Trạm Tấu; tỉnh Sơn La.",
  "lanhDao": [
   {
    "ten": "Giàng A Vừ",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Bản Mí Háng Tâu, xã Púng Luông, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Anh Thủy",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Bản Mí Háng Tâu, xã Púng Luông, tỉnh Lào Cai"
   },
   {
    "ten": "Phạm Tiến Lâm",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Bản Mí Háng Tâu, xã Púng Luông, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Mù Cang Chải",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của, xã Kim Nọi, xã Mồ Dề, xã Chế Cu Nha và thị trấn Mù Cang Chải thuộc huyện Mù Cang Chải, tỉnh Yên Bái hiện nay thành xã Mù Cang Chải.",
  "dienTich": "146,95 km²",
  "danSo": "14.773 người",
  "giap": "Xã Mù Cang Chải giáp xã Nậm Có, xã Tú Lệ, xã Púng Luông, xã Lao Chải, xã Khao Mang, xã Minh Lương.",
  "lanhDao": [
   {
    "ten": "Giàng A Câu",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn 3, xã Mù Cang Chải, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Cảnh Minh",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn 3, xã Mù Cang Chải, tỉnh Lào Cai"
   },
   {
    "ten": "Trần Ngọc Hiệp",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn 3, xã Mù Cang Chải, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Nậm Có",
  "loai": "xã",
  "moTa": "",
  "dienTich": "",
  "danSo": "",
  "giap": "",
  "lanhDao": [
   {
    "ten": "Khang A Chua",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Bản Có Thái, xã Nậm Có, tỉnh Lào Cai"
   },
   {
    "ten": "Tô Văn Học",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Bản Có Thái, xã Nậm Có, tỉnh Lào Cai"
   },
   {
    "ten": "Sùng Thành Công",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Bản Có Thái, xã Nậm Có, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Việt Hồng",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Việt Cường, xã Vân Hội và xã Việt Hồng thuộc huyện Trấn Yên, tỉnh Yên Bái hiện nay thành xã Việt Hồng.",
  "dienTich": "",
  "danSo": "",
  "giap": "Xã Việt Hồng giáp xã Chấn Thịnh, xã Lương Thịnh, phường Âu Lâu; tỉnh Phú Thọ.",
  "lanhDao": [
   {
    "ten": "Hoàng Mạnh Hà",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn 3A, Xã Việt Hồng, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Thị Kim Xuân",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn 3A, Xã Việt Hồng, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Tiến Chiển",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn 3A, Xã Việt Hồng, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Quy Mông",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Kiên Thành, xã Y Can và xã Quy Mông thuộc huyện Trấn Yên, tỉnh Yên Bái hiện nay thành xã Quy Mông.",
  "dienTich": "",
  "danSo": "",
  "giap": "Xã Quy Mông giáp xã Lương Thịnh, xã Hưng Khánh, xã Mỏ Vàng, xã Xuân Ái, xã Trấn Yên, phường Nam Cường, phường Âu Lâu.",
  "lanhDao": [
   {
    "ten": "Trần Ngọc Thư",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Hồng Tiến, xã Quy Mông, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Quang Trung",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Thắng Lợi, xã Quy Mông, tỉnh Lào Cai"
   },
   {
    "ten": "Phạm Văn Hoàn",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Thắng Lợi, xã Quy Mông, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Hợp Thành",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Tả Phời và xã Hợp Thành thuộc thành phố Lào Cai, tỉnh Lào Cai hiện nay thành xã Hợp Thành.",
  "dienTich": "116,31 km²",
  "danSo": "12.514 người",
  "giap": "Xã Hợp Thành giáp xã Cốc San, phường Cam Đường, xã Gia Phú, xã Bản Hồ, xã Tả Van, xã Tả Phìn và phường Sa Pa.",
  "lanhDao": [
   {
    "ten": "Đoàn Ngọc Tuyến",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Cóc 2, xã Hợp Thành, tỉnh Lào Cai"
   },
   {
    "ten": "Đoàn Văn Ngàn",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Cóc 2, xã Hợp Thành, tỉnh Lào Cai"
   },
   {
    "ten": "Ngô Vũ Quốc",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Cóc 2, xã Hợp Thành, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Cốc San",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Cốc San, xã Đồng Tuyển thuộc thành phố Lào Cai và xã Tòng Sành thuộc huyện Bát Xát, tỉnh Lào Cai hiện nay thành xã Cốc San.",
  "dienTich": "57,19 km²",
  "danSo": "11.085 người",
  "giap": "Xã Cốc San giáp xã Bát Xát, phường Lào Cai, phường Cam Đường, xã Hợp Thành và xã Tả Phìn.",
  "lanhDao": [
   {
    "ten": "Đặng Công Hải",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Củm Thượng 1, xã Cốc San, tỉnh Lào Cai"
   },
   {
    "ten": "Giàng Thị Mai",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Tòng Chú 3, xã Cốc San, tỉnh Lào Cai"
   },
   {
    "ten": "Trần Thái Học",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Tòng Chú 3, xã Cốc San, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Bảo Thắng",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Sơn Hà, xã Sơn Hải, xã Thái Niên và thị trấn Phố Lu thuộc huyện Bảo Thắng, tỉnh Lào Cai hiện nay thành xã Bảo Thắng.",
  "dienTich": "160,44 km²",
  "danSo": "32.800 người",
  "giap": "Xã Bảo Thắng giáp phường Lào Cai, phường Cam Đường, xã Phong Hải, xã Gia Phú, xã Tằng Loỏng, xã Xuân Quang và xã Bảo Hà.",
  "lanhDao": [
   {
    "ten": "Lý Thị Vinh",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Số 020, đường Thanh Niên, Tổ dân phố Phú Thành 4, xã Bảo Thắng, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Đức Dũng",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Số 85, đường 19/5, Tổ dân phố Phú Thành 3, xã Bảo Thắng, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Trung Thành",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Điểm chính: Số nhà 72, đường 19/5, thị trấn Phố Lu, huyện Bảo Thắng. Điểm 2: Thôn Đo Ngoài, xã Thái Niên, huyện Bảo Thắng (trụ sở UBND xã Thái Niên cũ)"
   }
  ]
 },
 {
  "ten": "Xã Gia Phú",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Gia Phú, xã Xuân Giao thuộc huyện Bảo Thắng và xã Thống Nhất thuộc thành phố Lào Cai, tỉnh Lào Cai hiện nay thành xã Gia Phú.",
  "dienTich": "102,42 km²",
  "danSo": "28.458 người",
  "giap": "Xã Gia Phú giáp phường Cam Đường, xã Hợp Thành, xã Bản Hồ, xã Mường Bo, xã Bảo Thắng và xã Tằng Loỏng.",
  "lanhDao": [
   {
    "ten": "Ngô Minh Quế",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Phú Xuân, xã Gia Phú, tỉnh Lào Cai"
   },
   {
    "ten": "Hoàng Anh Tuấn",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Phú Xuân, xã Gia Phú, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Đức Bình",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Phú Xuân, xã Gia Phú, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Tằng Loỏng",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Phú Nhuận và thị trấn Tằng Loỏng thuộc huyện Bảo Thắng, tỉnh Lào Cai hiện nay thành xã Tằng Loỏng.",
  "dienTich": "125,76 km²",
  "danSo": "20.533 người",
  "giap": "Xã Tằng Loỏng giáp xã Gia Phú, xã Mường Bo, xã Võ Lao, xã Bảo Thắng và xã Bảo Hà.",
  "lanhDao": [
   {
    "ten": "Nguyễn Quang Úy",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Tổ dân phố số 6, xã Tằng Loỏng, tỉnh Lào Cai"
   },
   {
    "ten": "Lê Trung Thành",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Tổ dân phố số 6, xã Tằng Loỏng, tỉnh Lào Cai"
   },
   {
    "ten": "Đỗ Bá Hùng",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Điểm chính: Tổ dân phố số 6, xã Tằng Loỏng, tỉnh Lào Cai Điểm 2: Thôn Phú Hải 2, xã Phú Nhuận cũ, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Xuân Quang",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Phong Niên, xã Trì Quang và xã Xuân Quang thuộc huyện Bảo Thắng, tỉnh Lào Cai hiện nay thành xã Xuân Quang.",
  "dienTich": "137,71 km²",
  "danSo": "27.218 người",
  "giap": "Xã Xuân Quang giáp xã Phong Hải, xã Bảo Nhai, xã Cốc Lầu, xã Bảo Thắng, xã Thượng Hà và xã Bảo Hà.",
  "lanhDao": [
   {
    "ten": "Đỗ Đức Liệu",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Hang Đá, xã Xuân Quang, tỉnh Lào Cai"
   },
   {
    "ten": "Thào Thị Mỷ",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Trụ sở HĐND: Thôn Cốc Sâm 2, xã Xuân Quang, tỉnh Lào Cai (Trụ sở UBND xã Phong Niên cũ). Trụ sở UBND: Thôn Hang Đá, xã Xuân Quang, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Quang Ngọc",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Điểm chính: Thôn Hang Đá, xã Xuân Quang, tỉnh Lào Cai Điểm 2: Thôn Trì Thượng, xã Trì Quang, tỉnh Lào Cai (Trụ sở UBND xã Trì Quang cũ)"
   }
  ]
 },
 {
  "ten": "Xã Phong Hải",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Bản Cầm và thị trấn Nông Trường Phong Hải thuộc huyện Bảo Thắng, tỉnh Lào Cai hiện nay thành xã Phong Hải.",
  "dienTich": "120,95 km²",
  "danSo": "16.942 người",
  "giap": "Xã Phong Hải giáp phường Lào Cai, xã Bản Lầu, xã Cao Sơn, xã Bảo Nhai, xã Xuân Quang và xã Bảo Thắng.",
  "lanhDao": [
   {
    "ten": "Bùi Quang Hưng",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Tổ dân phố số 4, xã Phong Hải, tỉnh Lào Cai"
   },
   {
    "ten": "Phạm Văn Viên",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Tổ dân phố số 4, xã Phong Hải, tỉnh Lào Cai"
   },
   {
    "ten": "Vũ Trung Dũng",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Điểm chính: Tổ dân phố số 4, xã Phong Hải, tỉnh Lào Cai Điểm 2: Thôn Na Năng, xã Phong Hải, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Tả Củ Tỷ",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Lùng Cải và xã Tả Củ Tỷ thuộc huyện Bắc Hà, tỉnh Lào Cai hiện nay thành xã Tả Củ Tỷ.",
  "dienTich": "69,32 km²",
  "danSo": "6.551 người",
  "giap": "Xã Tả Củ Tỷ giáp xã Lùng Phình, xã Bắc Hà và tỉnh Tuyên Quang.",
  "lanhDao": [
   {
    "ten": "Nguyễn Thị Nga",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Sín Chải Lùng Chín, xã Tả Củ Tỷ, tỉnh Lào Cai"
   },
   {
    "ten": "Bùi Văn Vinh",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Sín Chải Lùng Chín, xã Tả Củ Tỷ, tỉnh Lào Cai"
   },
   {
    "ten": "Trần Ngọc Phú",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Sín Chải Lùng Chín, xã Tả Củ Tỷ, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Bản Liền",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Nậm Khánh và toàn bộ diện tích tự nhiên, quy mô dân số của xã Bản Liền thuộc huyện Bắc Hà, tỉnh Lào Cai hiện nay thành xã Bản Liền.",
  "dienTich": "76,69 km²",
  "danSo": "4.221 người",
  "giap": "Xã Bản Liền giáp xã Bắc Hà, xã Nghĩa Đô, xã Cốc Lầu, xã Bảo Nhai và tỉnh Tuyên Quang.",
  "lanhDao": [
   {
    "ten": "Tráng A Sơn",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Đội 2, xã Bản Liền, tỉnh Lào Cai"
   },
   {
    "ten": "Vàng A Dương",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Đội 2, xã Bản Liền, tỉnh Lào Cai"
   },
   {
    "ten": "Lương Mạnh Hà",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Đội 2, xã Bản Liền, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Bắc Hà",
  "loai": "xã",
  "moTa": "Sắp xếp toà toàn bộ diện tích tự nhiên, quy mô dân số của xã Na Hối, xã Thải Giàng Phố, xã Bản Phố, xã Hoàng Thu Phố, xã Nậm Mòn và thị trấn Bắc Hà thuộc huyện Bắc Hà, tỉnh Lào Cai hiện nay thành xã Bắc Hà.",
  "dienTich": "179,72 km²",
  "danSo": "30.521 người",
  "giap": "Xã Bắc Hà giáp xã Sín Chéng, xã Lùng Phình, xã Tả Củ Tỷ, xã Bản Liền, xã Bảo Nhai và xã Cao Sơn.",
  "lanhDao": [
   {
    "ten": "Nguyễn Duy Hòa",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Tổ dân phố Nậm Sắt 2, xã Bắc Hà, tỉnh Lào Cai"
   },
   {
    "ten": "Bùi Thị Lý",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Tổ dân phố Nậm Sắt 2, xã Bắc Hà, tỉnh Lào Cai"
   },
   {
    "ten": "Bùi Minh Hải",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Tổ dân phố Nậm Sắt 2, xã Bắc Hà, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Lùng Phình",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Tả Van Chư, xã Lùng Phình thuộc huyện Bắc Hà và xã Lùng Thẩn thuộc huyện Si Ma Cai, tỉnh Lào Cai hiện nay thành xã Lùng Phình.",
  "dienTich": "101,01 km²",
  "danSo": "12.131 người",
  "giap": "Xã Lùng Phình giáp xã Si Ma Cai, xã Sín Chéng, xã Bắc Hà, xã Tả Củ Tỷ và tỉnh Tuyên Quang.",
  "lanhDao": [
   {
    "ten": "Trần Hoàng Tuân",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Lùng Phình, xã Lùng Phình, tỉnh Lào Cai"
   },
   {
    "ten": "Trần Xuân Hiếu",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Lùng Phình, xã Lùng Phình, tỉnh Lào Cai"
   },
   {
    "ten": "Lê Hải Yến",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Lùng Phình, xã Lùng Phình, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Cốc Lầu",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Nậm Lúc, xã Bản Cái và xã Cốc Lầu thuộc huyện Bắc Hà, tỉnh Lào Cai hiện nay thành xã Cốc Lầu.",
  "dienTich": "135,81 km²",
  "danSo": "8.800 người",
  "giap": "Xã Cốc Lầu giáp xã Bảo Nhai, xã Bản Liền, xã Nghĩa Đô, xã Xuân Hòa, xã Thượng Hà và xã Xuân Quang.",
  "lanhDao": [
   {
    "ten": "Lý Xuân Thành",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Hà Tiên, xã Cốc Lầu, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Xuân Giang",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Nậm Kha 2, xã Cốc Lầu, tỉnh Lào Cai"
   },
   {
    "ten": "Phạm Văn Điều",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Nậm Kha 2, xã Cốc Lầu, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Bảo Nhai",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Nậm Đét, xã Cốc Ly và xã Bảo Nhai thuộc huyện Bắc Hà, tỉnh Lào Cai hiện nay thành xã Bảo Nhai.",
  "dienTich": "156,02 km²",
  "danSo": "17.394 người",
  "giap": "Xã Bảo Nhai giáp xã Cao Sơn, xã Bắc Hà, xã Bản Liền, xã Cốc Lầu, xã Xuân Quang và xã Phong Hải.",
  "lanhDao": [
   {
    "ten": "Trần Xuân Thảo",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Bảo Tân 1, xã Bảo Nhai, tỉnh Lào Cai"
   },
   {
    "ten": "Đinh Mạnh Ninh",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Bảo Tân 1, xã Bảo Nhai, tỉnh Lào Cai"
   },
   {
    "ten": "Đặng Văn Phương",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Bảo Tân 1, xã Bảo Nhai, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Bát Xát",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Bản Vược, xã Bản Qua, xã Phìn Ngan, xã Quang Kim và thị trấn Bát Xát thuộc huyện Bát Xát, tỉnh Lào Cai hiện nay thành xã Bát Xát.",
  "dienTich": "189,98 km²",
  "danSo": "27.229 người",
  "giap": "Xã Bát Xát giáp xã Bản Xèo, xã Trịnh Tường, xã Ngũ Chỉ Sơn, xã Cốc San, xã Tả Phìn, phường Lào Cai và nước Cộng hoà Nhân dân Trung Hoa.",
  "lanhDao": [
   {
    "ten": "Nguyễn Kiều Phương",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Số 088, đường Hoàng Liên, xã Bát Xát, tỉnh Lào Cai"
   },
   {
    "ten": "Vũ Hồng Phương",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Số 479, đường Hùng Vương, xã Bát Xát, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Mạnh Hùng",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Số 025, đường Hoàng Hoa Thám, xã Bát Xát, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Bản Xèo",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Pa Cheo, xã Mường Vi và xã Bản Xèo thuộc huyện Bát Xát, tỉnh Lào Cai hiện nay thành xã Bản Xèo.",
  "dienTich": "78,34 km²",
  "danSo": "8.560 người",
  "giap": "Xã Bản Xèo giáp xã Dền Sáng, xã Trịnh Tường, xã Bát Xát, xã Mường Hum và xã Ngũ Chỉ Sơn.",
  "lanhDao": [
   {
    "ten": "Bàn Thanh Thảo",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Bản Xèo, xã Bản Xèo, tỉnh Lào Cai"
   },
   {
    "ten": "Ngô Quốc Cường",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Bản Xèo, xã Bản Xèo, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Việt Cường",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Bản Xèo, xã Bản Xèo, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Trịnh Tường",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Cốc Mỳ và xã Trịnh Tường thuộc huyện Bát Xát, tỉnh Lào Cai hiện nay thành xã Trịnh Tường.",
  "dienTich": "146,56 km²",
  "danSo": "12.376 người",
  "giap": "Xã Trịnh Tường giáp xã A Mú Sung, xã Y Tý, xã Bát Xát, xã Bản Xèo, xã Dền Sáng và nước Cộng hoà Nhân dân Trung Hoa.",
  "lanhDao": [
   {
    "ten": "Nguyễn Thế Tài",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Phố Mới 1, xã Trịnh Tường, tỉnh Lào Cai"
   },
   {
    "ten": "Phạm Tất Cường",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Phố Mới 1, xã Trịnh Tường, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Bá Cảnh",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Phố Mới 1, xã Trịnh Tường, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Mường Hum",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Nậm Pung, xã Trung Lèng Hồ và xã Mường Hum thuộc huyện Bát Xát, tỉnh Lào Cai hiện nay thành xã Mường Hum.",
  "dienTich": "212,8 km²",
  "danSo": "6.814 người",
  "giap": "Xã Mường Hum giáp xã Dền Sáng, xã Bản Xèo, xã Ngũ Chỉ Sơn và Giáp tỉnh Lai Châu.",
  "lanhDao": [
   {
    "ten": "Nguyễn Hồng Sơn",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Mường Hum, xã Mường Hum, tỉnh Lào Cai"
   },
   {
    "ten": "Phạm Anh Xuân",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Mường Hum, xã Mường Hum, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Ngọc Minh",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Mường Hum, xã Mường Hum, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Dền Sáng",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Dền Thàng, xã Sàng Ma Sáo và xã Dền Sáng thuộc huyện Bát Xát, tỉnh Lào Cai hiện nay thành xã Dền Sáng.",
  "dienTich": "148,23 km²",
  "danSo": "12.160 người",
  "giap": "Xã Dền Sáng giáp xã Y Tý, xã Trịnh Tường, xã Bản Xèo, xã Mường Hum và tỉnh Lai Châu.",
  "lanhDao": [
   {
    "ten": "Vàng Seo Say",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Dền Sáng, xã Dền Sáng, tỉnh Lào Cai"
   },
   {
    "ten": "Lý Việt Hùng",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Dền Sáng, xã Dền Sáng, tỉnh Lào Cai"
   },
   {
    "ten": "Phạm Trung Kiên",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Dền Sáng, xã Dền Sáng, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã A Mú Sung",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Nậm Chạc và xã A Mu Sung thuộc huyện Bát Xát, tỉnh Lào Cai hiện nay thành xã A Mú Sung.",
  "dienTich": "",
  "danSo": "",
  "giap": "Xã A Mú Sung giáp xã Y Tý, xã Trịnh Tường và nước Cộng hoà Nhân dân Trung Hoa.",
  "lanhDao": [
   {
    "ten": "Trần Quốc Định",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Y Giang, xã A Mú Sung, tỉnh Lào Cai"
   },
   {
    "ten": "Trần Văn Đằng",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Y Giang, xã A Mú Sung, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Thanh Trình",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Y Giang, xã A Mú Sung, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Y Tý",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã A Lù và xã Y Tý thuộc huyện Bát Xát, tỉnh Lào Cai hiện nay thành xã Y Tý.",
  "dienTich": "127,58 km²",
  "danSo": "10.304 người",
  "giap": "Xã Y Tý giáp xã A Mú Sung, xã Trịnh Tường, xã Dền Sáng; tỉnh Lai Châu và nước Cộng hoà Nhân dân Trung Hoa.",
  "lanhDao": [
   {
    "ten": "Tô Văn Thanh",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Ngải Trồ, xã Y Tý, tỉnh Lào Cai"
   },
   {
    "ten": "Cao Văn Văn",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Ngải Trồ, xã Y Tý, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Văn Tài",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Ngải Trồ, xã Y Tý, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Bảo Yên",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Yên Sơn, xã Lương Sơn, xã Xuân Thượng và thị trấn Phố Ràng thuộc huyện Bảo Yên, tỉnh Lào Cai hiện nay thành xã Bảo Yên.",
  "dienTich": "119,15 km²",
  "danSo": "21.560 người",
  "giap": "Xã Bảo Yên giáp xã Bảo Hà, xã Thượng Hà, xã Xuân Hòa, xã Phúc Khánh, xã Lâm Giang và tỉnh Tuyên Quang.",
  "lanhDao": [
   {
    "ten": "Hoàng Quốc Bảo",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": ""
   },
   {
    "ten": "Lý Thị Bầu",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": ""
   },
   {
    "ten": "Trần Trọng Thông",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": ""
   }
  ]
 },
 {
  "ten": "Xã Bảo Hà",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Kim Sơn, xã Cam Cọn, xã Bảo Hà thuộc huyện Bảo Yên và xã Tân An, xã Tân Thượng thuộc huyện Văn Bàn, tỉnh Lào Cai hiện nay thành xã Bảo Hà.",
  "dienTich": "243,00 km²",
  "danSo": "34.115 người",
  "giap": "Xã Bảo Hà giáp xã Bảo Thắng, xã Xuân Quang, xã Thượng Hà, xã Bảo Yên, xã Chiềng Ken, xã Văn Bàn, xã Võ Lao, xã Tằng Loỏng, xã Lâm Giang và xã Châu Quế.",
  "lanhDao": [
   {
    "ten": "Nguyễn Anh Dũng",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Tân An 1, xã Tân An cũ, tỉnh Lào Cai"
   },
   {
    "ten": "Phạm Thành Long",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Bản Lâm Sản, xã Bảo Hà, tỉnh Lào Cai"
   },
   {
    "ten": "Trần Trung Kiên",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Bản Lâm Sản, xã Bảo Hà, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Phúc Khánh",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Việt Tiến và xã Phúc Khánh thuộc huyện Bảo Yên, tỉnh Lào Cai hiện nay thành xã Phúc Khánh.",
  "dienTich": "114,04 km²",
  "danSo": "8.534 người",
  "giap": "Xã Phúc Khánh giáp xã Bảo Yên, xã Lâm Thượng, xã Tân Lĩnh, xã Khánh Hoà, xã Lâm Giang và tỉnh Tuyên Quang.",
  "lanhDao": [
   {
    "ten": "Hoàng Quốc Hùng",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Cầu Cóc, xã Phúc Khánh, tỉnh Lào Cai"
   },
   {
    "ten": "Phạm Anh Tuấn",
    "chucVu": "Phó Bí thư Thường trực Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Cầu Cóc, xã Phúc Khánh, tỉnh Lào Cai"
   },
   {
    "ten": "Trịnh Thị Duyên",
    "chucVu": "Phó Bí thư Đảng ủy, Chủ tịch UBND xã",
    "truSo": "HĐND-UBND xã",
    "diaChi": "Thôn Đòng Mòng 2, xã Phúc Khánh, tỉnh Lào Cai"
   },
   {
    "ten": "Đoàn Trần Sơn",
    "chucVu": "Phó Chủ tịch UBND xã, Giám đốc Trung tâm PVHCC",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Đòng Mòng 2, xã Phúc Khánh, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Xuân Hòa",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Tân Dương và xã Xuân Hòa thuộc huyện Bảo Yên, tỉnh Lào Cai hiện nay thành xã Xuân Hòa.",
  "dienTich": "107,78 km²",
  "danSo": "12.960 người",
  "giap": "Xã Xuân Hòa giáp xã Nghĩa Đô, xã Cốc Lầu, xã Thượng Hà, xã Bảo Yên và tỉnh Tuyên Quang.",
  "lanhDao": [
   {
    "ten": "Nguyễn Khắc Nam",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Bản Mủng, xã Tân Dương cũ, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Sĩ Hồng",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Bản Mai Thượng, xã Xuân Hòa, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Văn Long",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Bản Mai Thượng, xã Xuân Hòa, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Nghĩa Đô",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Tân Tiến, xã Vĩnh Yên và xã Nghĩa Đô thuộc huyện Bảo Yên, tỉnh Lào Cai hiện nay thành xã Nghĩa Đô.",
  "dienTich": "159,42 km²",
  "danSo": "13.906 người",
  "giap": "Xã Nghĩa Đô giáp xã Bản Liền, xã Cốc Lầu, xã Xuân Hòa và tỉnh Tuyên Quang.",
  "lanhDao": [
   {
    "ten": "Nguyễn Văn Phương",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Bản Pác Mạc, xã Vĩnh Yên cũ, tỉnh Lào Cai"
   },
   {
    "ten": "Lý Văn Bảo",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Bản Nà Đình, xã Nghĩa Đô, tỉnh Lào Cai"
   },
   {
    "ten": "Đỗ Văn Lưu",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Bản Nà Đình, xã Nghĩa Đô, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Thượng Hà",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Điện Quan, xã Minh Tân và xã Thượng Hà thuộc huyện Bảo Yên, tỉnh Lào Cai hiện nay thành xã Thượng Hà.",
  "dienTich": "143,84 km²",
  "danSo": "14.160 người",
  "giap": "Xã Thượng Hà giáp xã Cốc Lầu, xã Xuân Quang, xã Xuân Hòa, xã Bảo Yên và xã Bảo Hà.",
  "lanhDao": [
   {
    "ten": "Nguyễn Công Tư",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Bản Minh Hải, xã Minh Tân cũ, tỉnh Lào Cai"
   },
   {
    "ten": "Hoàng Thanh Bình",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Bản 3 Vài Siêu, xã Thượng Hà, tỉnh Lào Cai"
   },
   {
    "ten": "Phạm Duy Thịnh",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Bản 3 Vài Siêu, xã Thượng Hà, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Dương Quỳ",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Thẳm Dương và xã Dương Quỳ thuộc huyện Văn Bàn, tỉnh Lào Cai hiện nay thành xã Dương Quỳ.",
  "dienTich": "157,10 km²",
  "danSo": "8.925 người",
  "giap": "Xã Dương Quỳ giáp xã Nậm Chày, xã Văn Bàn, xã Khánh Yên và xã Minh Lương.",
  "lanhDao": [
   {
    "ten": "Nguyễn Thị Trâm",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Bản Thẳm, xã Thẳm Dương cũ, tỉnh Lào Cai"
   },
   {
    "ten": "Đỗ Đăng Hảo",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Tông Hốc, xã Dương Quỳ, tỉnh Lào Cai"
   },
   {
    "ten": "Phạm Đức Huấn",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Tông Hốc, xã Dương Quỳ, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Nậm Xé",
  "loai": "xã",
  "moTa": "",
  "dienTich": "",
  "danSo": "",
  "giap": "",
  "lanhDao": [
   {
    "ten": "Hà Văn Toàn",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Tu Hạ, xã Nậm Xé, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Trung Thành",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Tu Hạ, xã Nậm Xé, tỉnh Lào Cai"
   },
   {
    "ten": "Đinh Phúc Hạnh",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Tu Hạ, xã Nậm Xé, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Minh Lương",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Nậm Xây và xã Minh Lương thuộc huyện Văn Bàn, tỉnh Lào Cai hiện nay thành xã Minh Lương.",
  "dienTich": "206,58 km²",
  "danSo": "9.155 người",
  "giap": "Xã Minh Lương giáp xã Nậm Chày, xã Nậm Xé, xã Khánh Yên, xã Dương Quỳ, xã Nậm Có, xã Mù Cang Chải và xã Khao Mang.",
  "lanhDao": [
   {
    "ten": "Đặng Xuân Phương",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn 1 Minh Hạ, xã Minh Lương, tỉnh Lào Cai"
   },
   {
    "ten": "Vàng A Tớ",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Nậm Van, xã Minh Lương, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Huy Việt",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Nậm Van, xã Minh Lương, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Nậm Chày",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Dần Thàng và xã Nậm Chày thuộc huyện Văn Bàn, tỉnh Lào Cai hiện nay thành xã Nậm Chày.",
  "dienTich": "142,13 km²",
  "danSo": "5.605 người",
  "giap": "Xã Nậm Chày giáp xã Mường Bo, xã Nậm Xé, xã Võ Lao, xã Văn Bàn, xã Dương Quỳ và xã Minh Lương.",
  "lanhDao": [
   {
    "ten": "Lê Xuân Quỳnh",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Nậm Mười, xã Nậm Chày, tỉnh Lào Cai"
   },
   {
    "ten": "Bùi Trung Kiên",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Hỏm Dưới, xã Nậm Chày, tỉnh Lào Cai"
   },
   {
    "ten": "La Xuân Thắm",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Trụ sở 1: Thôn Hỏm Dưới, xã Nậm Chày, tỉnh Lào Cai Trụ sở 2: Thôn Nậm Mười, xã Nậm Chày, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Khánh Yên",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Khánh Yên Trung, xã Liêm Phú và xã Khánh Yên Hạ thuộc huyện Văn Bàn, tỉnh Lào Cai hiện nay thành xã Khánh Yên.",
  "dienTich": "173,58 km²",
  "danSo": "14.272 người",
  "giap": "Xã Khánh Yên giáp xã Văn Bàn, xã Chiềng Ken, xã Dương Quỳ, xã Minh Lương và xã Nậm Có.",
  "lanhDao": [
   {
    "ten": "La Tiến Thuật",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Trung Tâm, xã Khánh Yên Trung cũ, tỉnh Lào Cai"
   },
   {
    "ten": "Lò Thị Huyền Trang",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Độc Lập, xã Khánh Yên Hạ cũ, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Hữu Thiện",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Độc Lập - Trụ sở chính (xã Khánh Yên Hạ cũ), tỉnh Lào Cai Điểm giao dịch tại thôn Trung Tâm, xã Khánh Yên Trung cũ, tỉnh Lào Cai Điểm giao dịch tại thôn Ỏ, xã Liêm Phú cũ, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Chiềng Ken",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Nậm Tha và xã Chiềng Ken thuộc huyện Văn Bàn, tỉnh Lào Cai hiện nay thành xã Chiềng Ken",
  "dienTich": "191,25 km²",
  "danSo": "9.306 người",
  "giap": "Xã Chiềng Ken giáp xã Văn Bàn, xã Khánh Yên, xã Bảo Hà, xã Châu Quế, xã Phong Dụ Hạ, xã Phong Dụ Thượng và xã Nậm Có.",
  "lanhDao": [
   {
    "ten": "Lương Thanh Hương",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Bẻ 3, xã Chiềng Ken, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Văn Dần",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Bẻ 3, xã Chiềng Ken, tỉnh Lào Cai"
   },
   {
    "ten": "Đinh Đắc Trí",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Bẻ 3, xã Chiềng Ken, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Võ Lao",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Nậm Mả, xã Nậm Dạng và xã Võ Lao, tỉnh Lào Cai hiện nay thành xã Võ Lao.",
  "dienTich": "152,83 km²",
  "danSo": "17.912 người",
  "giap": "Xã Võ Lao giáp xã Tằng Loỏng, xã Mường Bo, xã Nậm Chày, xã Bảo Hà và xã Văn Bàn.",
  "lanhDao": [
   {
    "ten": "Dương Đức Toàn",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Nậm Mả, xã Nậm Mả cũ, tỉnh Lào Cai"
   },
   {
    "ten": "Hà Văn Thảo",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Là 1, xã Võ Lao, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Khánh Toàn",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Là 1, xã Võ Lao, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Văn Bàn",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Khánh Yên Thượng, xã Sơn Thuỷ, xã Làng Giàng, xã Hòa Mạc và thị trấn Khánh Yên thuộc huyện Văn Bàn, tỉnh Lào Cai hiện nay thành xã Văn Bàn.",
  "dienTich": "156,74 km²",
  "danSo": "23.943 người",
  "giap": "Xã Văn Bàn giáp xã Võ Lao, xã Nậm Chày, xã Chiềng Ken, xã Dương Quỳ, xã Khánh Yên và xã Bảo Hà.",
  "lanhDao": [
   {
    "ten": "Nguyễn Anh Chuyên",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Văn Tiến, xã Văn Bàn, tỉnh Lào Cai"
   },
   {
    "ten": "Trịnh Xuân Quyết",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Văn Tiến, xã Văn Bàn, tỉnh Lào Cai"
   },
   {
    "ten": "Vũ Xuân Thủy",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Văn Tiến, xã Văn Bàn, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Bản Lầu",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Bản Sen, xã Lùng Vai và xã Bản Lầu thuộc huyện Mường Khương, tỉnh Lào Cai hiện nay thành xã Bản Lầu.",
  "dienTich": "125,29 km²",
  "danSo": "18.559 người",
  "giap": "Xã Bản Lầu giáp xã Mường Khương, xã Cao Sơn, xã Phong Hải, phường Lào Cai và nước Cộng hoà Nhân dân Trung Hoa.",
  "lanhDao": [
   {
    "ten": "Nguyễn Trọng Huân",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Trung tâm, xã Bản Lầu, tỉnh Lào Cai (Trụ sở Đảng ủy - HĐND- UBND xã Bản Lầu cũ)"
   },
   {
    "ten": "Tô Việt Thành",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Bản Sen, xã Bản Lầu, tỉnh Lào Cai (Trụ sở Đảng ủy - HĐND - UBND xã Bản Sen cũ)"
   },
   {
    "ten": "Giang Trung Dũng",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": ""
   }
  ]
 },
 {
  "ten": "Xã Pha Long",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Tả Ngài Chồ, xã Dìn Chin, xã Tả Gia Khâu và xã Pha Long thuộc huyện Mường Khương, tỉnh Lào Cai hiện nay thành xã Pha Long.",
  "dienTich": "105,56 km²",
  "danSo": "14.449 người",
  "giap": "Xã Pha Long giáp xã Mường Khương, xã Sín Chéng, xã Si Ma Cai và nước Cộng hoà Nhân dân Trung Hoa.",
  "lanhDao": [
   {
    "ten": "Hoàng Văn Quang",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Tả Lủ, xã Pha Long, tỉnh Lào Cai (Trụ sở Đảng ủy - HĐND - UBND xã Tả Ngài Chồ cũ)"
   },
   {
    "ten": "Phạm Văn Năm",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Pha Long 1, xã Pha Long, tỉnh Lào Cai (Trụ sở Đảng ủy - HĐND - UBND xã Pha Long cũ)"
   },
   {
    "ten": "Phạm Tất Minh",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Pha Long 1, xã Pha Long, tỉnh Lào Cai (Trụ sở Đảng ủy - HĐND - UBND xã Pha Long cũ)"
   }
  ]
 },
 {
  "ten": "Xã Cao Sơn",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Lùng Khấu Nhin, xã Tả Thàng, xã La Pan Tẩn và xã Cao Sơn thuộc huyện Mường Khương, tỉnh Lào Cai hiện nay thành xã Cao Sơn.",
  "dienTich": "164,54 km²",
  "danSo": "14.025 người",
  "giap": "Xã Cao Sơn giáp xã Mường Khương, xã Sín Chéng, xã Bản Lầu, xã Phong Hải, xã Bảo Nhai và xã Bắc Hà.",
  "lanhDao": [
   {
    "ten": "Lý Xuân Thành",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Bãi Bằng, xã Cao Sơn, tỉnh Lào Cai (Trụ sở Đảng ủy - HĐND - UBND xã La Pan Tẩn cũ)"
   },
   {
    "ten": "Nguyễn Hoàng Chiến",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Lồ Suối Tủng, xã Cao Sơn, tỉnh Lào Cai (Trụ sở Đảng ủy - HĐND - UBND xã Cao Sơn cũ)"
   },
   {
    "ten": "Trần Hoàng Anh",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Điểm tiếp nhận 1: Thôn Lồ Suối Tủng, xã Cao Sơn, tỉnh Lào Cai (Trụ sở Đảng ủy - HĐND - UBND xã Cao Sơn cũ) Điểm tiếp nhận 2: Thôn Tả Thàng, xã Cao Sơn, tỉnh Lào Cai ( Trụ sở Đảng ủy - HĐND - UBND xã Tả Thàng cũ) Điểm tiếp nhận 3: Thôn Sín Lùng Chải, xã Cao Sơn, tỉnh Lào Cai (Trụ sở Đảng ủy - HĐND - UBND xã Lùng Khấu Nhin cũ)"
   }
  ]
 },
 {
  "ten": "Xã Mường Khương",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Nậm Chảy, xã Thanh Bình, xã Tung Chung Phố, xã Nấm Lư và thị trấn Mường Khương thuộc huyện Mường Khương, tỉnh Lào Cai hiện nay thành xã Mường Khương.",
  "dienTich": "169,21 km²",
  "danSo": "24.433 người",
  "giap": "Xã Mường Khương giáp xã Pha Long, xã Sín Chéng, xã Cao Sơn, xã Bản Lầu và nước Cộng hoà Nhân dân Trung Hoa.",
  "lanhDao": [
   {
    "ten": "Giàng Seo Vần",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Tổ dân phố Sàng Chải, xã Mường Khương, tỉnh Lào Cai (Trụ sở Huyện ủy huyện Mường Khương cũ)"
   },
   {
    "ten": "Đặng Quốc Đoàn",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": ""
   },
   {
    "ten": "Nguyễn Hồng Hưng",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Điểm tiếp nhận 1: Tổ dân phố Na Khui, xã Mường Khương, tỉnh Lào Cai (Trụ sở UBND thị trấn Mường Khương cũ) Điểm tiếp nhận 2: Thôn Pạc Ngam, xã Mường Khương, tỉnh Lào Cai (Trụ sở xã Nấm Lư - Thôn Pạc Ngam, xã Nấm Lư cũ) Điểm tiếp nhận 3: Thôn Cốc Ngù, xã Mường Khương, tỉnh Lào Cai (Trụ sở xã Nậm Chảy, thôn Cốc Ngù, xã Nậm Chảy cũ)"
   }
  ]
 },
 {
  "ten": "Xã Tả Van",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Hoàng Liên, xã Mường Hoa và xã Tả Van thuộc thị xã Sa Pa, tỉnh Lào Cai hiện nay thành xã Tả Van.",
  "dienTich": "158,5 km²",
  "danSo": "18.636 người",
  "giap": "Xã Tả Van giáp phường Sa Pa, xã Hợp Thành, xã Bản Hồ và tỉnh Lai Châu.",
  "lanhDao": [
   {
    "ten": "Đỗ Văn Tân",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Hòa Sử Pán 1, xã Tả Van, tỉnh Lào Cai"
   },
   {
    "ten": "Giàng A Sở",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Hòa Sử Pán 1, xã Tả Van, tỉnh Lào Cai"
   },
   {
    "ten": "Phạm Bình Minh",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Tả Van Dáy 2, xã Tả Van, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Tả Phìn",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Trung Chải và xã Tả Phìn thuộc thị xã Sa Pa, tỉnh Lào Cai hiện nay thành xã Tả Phìn.",
  "dienTich": "74,68 km²",
  "danSo": "9.928 người",
  "giap": "Xã Tả Phìn giáp xã Ngũ Chỉ Sơn, xã Bát Xát, xã Cốc San, phường Sa Pa và xã Hợp Thành.",
  "lanhDao": [
   {
    "ten": "Thào A Sinh",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Sả Xéng, xã Tả Phìn, tỉnh Lào Cai"
   },
   {
    "ten": "Vũ Đức Hòa",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Sả Xéng, xã Tả Phìn, tỉnh Lào Cai"
   },
   {
    "ten": "Vũ Xuân Quý",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Sả Xéng, xã Tả Phìn, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Mường Bo",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Liên Minh và xã Mường Bo thuộc thị xã Sa Pa, tỉnh Lào Cai hiện nay thành xã Mường Bo.",
  "dienTich": "148,26 km²",
  "danSo": "7.225 người",
  "giap": "Xã Mường Bo giáp xã Bản Hồ, xã Gia Phú, xã Tằng Loỏng, xã Võ Lao xã Nậm Chày và xã Nậm Xé.",
  "lanhDao": [
   {
    "ten": "Nguyễn Trung Kiên",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Mường Bo 1, xã Mường Bo, tỉnh Lào Cai"
   },
   {
    "ten": "Nguyễn Trường Chinh",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Mường Bo 1, xã Mường Bo, tỉnh Lào Cai"
   },
   {
    "ten": "Đỗ Hiếu Thảo",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Mường Bo 1, xã Mường Bo, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Bản Hồ",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Thanh Bình và xã Bản Hồ thuộc thị xã Sa Pa, tỉnh Lào Cai hiện nay thành xã Bản Hồ.",
  "dienTich": "166,19 km²",
  "danSo": "9.351 người",
  "giap": "Xã Bản Hồ giáp xã Tả Van, xã Hợp Thành, xã Gia Phú, xã Nậm Xé, xã Mường Bo và tỉnh Lai Châu.",
  "lanhDao": [
   {
    "ten": "Nguyễn Việt Cường",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn La Ve, xã Bản Hồ, tỉnh Lào Cai"
   },
   {
    "ten": "Trần Đình Long",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Bản Sái, xã Bản Hồ, tỉnh Lào Cai"
   },
   {
    "ten": "Phạm Văn Quảng",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Bản Sái, xã Bản Hồ, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Ngũ Chỉ Sơn",
  "loai": "xã",
  "moTa": "",
  "dienTich": "",
  "danSo": "",
  "giap": "",
  "lanhDao": [
   {
    "ten": "Vàng Thị Bích Liên",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Can Hồ B, xã Ngũ Chỉ Sơn, tỉnh Lào Cai"
   },
   {
    "ten": "Đinh Huy Cường",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Can Hồ B, xã Ngũ Chỉ Sơn, tỉnh Lào Cai"
   },
   {
    "ten": "Trần Mạnh Hùng",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Trụ sở HĐND - UBND xã Ngũ Chỉ Sơn, thôn Can Hồ B, xã Ngũ Chỉ Sơn, tỉnh Lào Cai"
   }
  ]
 },
 {
  "ten": "Xã Sín Chéng",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Bản Mế, xã Thào Chư Phìn, xã Nàn Sín và xã Sín Chéng thuộc huyện Si Ma Cai, tỉnh Lào Cai hiện nay thành xã Sín Chéng.",
  "dienTich": "88,02 km²",
  "danSo": "13.841 người",
  "giap": "Xã Sín Chéng giáp xã Pha Long, xã Cao Sơn, xã Si Ma Cai, xã Lùng Phình và xã Bắc Hà.",
  "lanhDao": [
   {
    "ten": "Hoàng Trường Minh",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Mào Sao Chải, xã Sín Chéng, tỉnh Lào Cai (Trụ sở xã Sín Chéng cũ)"
   },
   {
    "ten": "Ngô Thị Hà",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Trụ sở HĐND: Thôn Na Pá, xã Sín Chéng, tỉnh Lào Cai (Trụ sở xã Bản Mế cũ) Trụ sở UBND: Thôn Mào Sao Chải, xã Sín Chéng, tỉnh Lào Cai (Trụ sở xã Sín Chéng cũ)"
   },
   {
    "ten": "Viên Đình Hiệp",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Mào Sao Chải, xã Sín Chéng, tỉnh Lào Cai (Trụ sở xã Sín Chéng cũ)"
   }
  ]
 },
 {
  "ten": "Xã Si Ma Cai",
  "loai": "xã",
  "moTa": "Sắp xếp toàn bộ diện tích tự nhiên, quy mô dân số của xã Sán Chải, xã Nàn Sán, xã Cán Cấu, xã Quan Hồ Thẩn và thị trấn Si Ma Cai thuộc huyện Si Ma Cai, tỉnh Lào Cai hiện nay thành xã Si Ma Cai.",
  "dienTich": "108,99 km²",
  "danSo": "22.871 người",
  "giap": "Xã Si Ma Cai giáp xã Pha Long, xã Sín Chéng, xã Lùng Phình; tỉnh Tuyên Quang và nước Cộng hoà Nhân dân Trung Hoa.",
  "lanhDao": [
   {
    "ten": "Hoàng Văn Dương",
    "chucVu": "Bí thư Đảng ủy xã",
    "truSo": "Đảng ủy",
    "diaChi": "Thôn Hang Rồng, xã Si Ma Cai, tỉnh Lào Cai (Trụ sở Huyện ủy cũ)"
   },
   {
    "ten": "Giàng A Giả",
    "chucVu": "Phó Bí thư Thường trực",
    "truSo": "HĐND-UBND",
    "diaChi": "Thôn Hoàng Thu Phố, xã Si Ma Cai, tỉnh Lào Cai (Trụ sở HĐND-UBND huyện cũ)"
   },
   {
    "ten": "Lương Đình Hạnh",
    "chucVu": "Phó Bí thư, Chủ tịch UBND xã",
    "truSo": "Trung tâm Phục vụ hành chính công",
    "diaChi": "Thôn Hang Rồng, xã Si Ma Cai, tỉnh"
   }
  ]
 }
];
