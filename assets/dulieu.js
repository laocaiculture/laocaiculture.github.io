/* =====================================================================
   DỮ LIỆU VĂN HÓA CÁC DÂN TỘC — TỈNH LÀO CAI MỚI
   Môn Giáo dục địa phương — dành cho học sinh THCS
   ---------------------------------------------------------------------
   HƯỚNG DẪN THÊM DÂN TỘC MỚI (dành cho thầy cô):
   1. Copy nguyên khối object của một dân tộc trong mảng DU_LIEU_DAN_TOC.
   2. Đổi "id" thành mã mới không dấu (ví dụ: "tay", "giay", "ha-nhi").
   3. Điền nội dung vào các mục. Mục nào chưa có dữ liệu thì để chuỗi rỗng ""
      — app sẽ tự hiển thị dòng "Thầy đang bổ sung nội dung này".
   4. Lưu file lại — app tự hiện dân tộc mới, không cần sửa chỗ nào khác.

   Cấu trúc mỗi dân tộc:
   {
     id: "ma-khong-dau",
     ten: "Tên dân tộc",
     vung: "[YB] hoặc [LC] + địa danh chính",
     mauChuDao: "#mã-màu-chủ-đạo",
     hoSo: { trangPhuc, nhaO, leHoi, danCa, amThuc, nghe },  // 6 mạch kiến thức
     songNgu: [ { viet, goc, nghia, mach } ],  // tên gọi song ngữ Việt – tiếng dân tộc
                                               // mach = mạch mà thuật ngữ thuộc về;
                                               // chưa có tên tiếng dân tộc thì để mảng rỗng []
     quiz: [ { cauHoi, dapAn: [4 đáp án], dapAnDung: vị-trí-0-đến-3, giaiThich } ],
     banDo: [ { diem: "Tên điểm", moTa: "Mô tả ngắn" } ]
   }
   ===================================================================== */

/* =====================================================================
   LINK CÁC GAME ĐÃ CÓ SẴN (phân khu Trò chơi)
   Điền link công khai vào đây khi có — thẻ game sẽ tự hoạt động,
   không cần sửa code ở chỗ nào khác. Để chuỗi rỗng "" = hiện "Sắp ra mắt".
   ===================================================================== */
const GAME_URLS = {
  laoCaiKyThu: "", // game đã cài thẳng trong app (mục Trò chơi) để chơi cả khi không có mạng — không dùng link ngoài nữa
  choPhienVungCao: "" // điền link công khai vào đây khi có
};

/* Dữ liệu mini-game "Nối lễ hội – dân tộc":
   le = tên lễ hội/phong tục, dt = dân tộc tổ chức, thieng = nghi lễ thiêng
   (chỉ giới thiệu trang trọng), ghiChu = chú thích ngắn nếu có. */
const GAME_NOI_CAP = [
  { le: "Lễ hội Gầu Tào", dt: "Người H'Mông" },
  { le: "Xòe Thái", dt: "Người Thái" },
  { le: "Lễ hội Roóng Poọc", dt: "Người Giáy", ghiChu: "Lễ hội xuống đồng" },
  { le: "Lễ mừng cơm mới", dt: "Người H'Mông" },
  { le: "Lễ Pút tồng", dt: "Người Dao Đỏ", thieng: true },
  { le: "Lễ Xên bản Xên mường", dt: "Người Thái" },
  { le: "Lễ cấp sắc", dt: "Người Dao Đỏ" },
  { le: "Hội Hạn khuống", dt: "Người Thái" }
];

/* Dữ liệu mini-game "Sắp xếp đúng thứ tự" — các bước làm cốm Tú Lệ
   (theo đúng mạch Ẩm thực của Người Thái trong kho dữ liệu). */
const GAME_SAP_XEP_COM = {
  tieuDe: "Sắp xếp các bước làm cốm Tú Lệ",
  cacBuoc: [
    "Chọn bông lúa nếp non",
    "Tuốt bằng tay",
    "Ngâm nước lạnh, loại hạt lép",
    "Rang trên chảo gang lửa nhỏ, đảo liên tục",
    "Để nguội",
    "Giã bằng cối",
    "Sảy trấu nhiều lần"
  ]
};

const DU_LIEU_DAN_TOC = [
  {
    id: "thai",
    ten: "Người Thái",
    vung: "[YB] Mường Lò – Nghĩa Lộ (Yên Bái cũ)",
    mauChuDao: "#1f6f4a",
    hoSo: {
      trangPhuc: [
        "Nữ mặc áo chẽn (áo cóm) trắng, hàng khuy bạc, thắt lưng thổ cẩm xanh lục, váy dài thướt tha, khăn piêu; đeo xà tích (dây xích bạc đeo hông).",
        "Khi múa xòe thêm khăn đỏ dài quàng qua cổ.",
        "Thái Trắng mặc áo cổ chữ V, Thái Đen mặc áo cổ đứng cài cúc bướm. Thiếu nữ búi tóc sau gáy, phụ nữ đã có chồng búi tóc trên đỉnh đầu (tằng cẩu) — nhìn kiểu búi tóc là biết người con gái đã có gia đình hay chưa."
      ],
      nhaO: [
        "Nhà sàn gỗ ở thung lũng Mường Lò (một trong 4 cánh đồng lớn nhất Tây Bắc, nổi tiếng “gạo trắng, nước trong”); suối Nậm Thia uốn lượn; có guồng nước bên suối."
      ],
      leHoi: [
        "Nghệ thuật Xòe Thái được UNESCO ghi danh Di sản văn hóa phi vật thể đại diện của nhân loại (lễ đón bằng tổ chức tại Mường Lò năm 2022).",
        "Còn gìn giữ 6 điệu xòe cổ: khắm khen (nắm tay nhau vòng tròn — đoàn kết), khắm khăn mời lẩu (nâng khăn mời rượu — mến khách), phá xí (bốn phương trời đất), đổn hôn (tiến lùi — tình người gắn chặt), nhôm khăn (tung khăn — niềm vui mùa lúa), ỏm lọm tốp mư (vòng tròn vỗ tay — vui mừng gặp gỡ). Vòng xòe đông người gọi là “đại xòe”.",
        "Lễ Xên bản Xên mường (cúng bản, cúng mường — tri ân tiền nhân).",
        "Hội Hạn khuống (trai gái đối đáp giao duyên) là Di sản văn hóa phi vật thể quốc gia."
      ],
      danCa: [
        "Khèn, trống và 6 loại pí chế tác từ tre, nứa."
      ],
      amThuc: [
        "Cốm Tú Lệ — làm từ nếp non, rang trên chảo gang lửa nhỏ đảo liên tục, giã bằng cối, giữ màu xanh dẻo thơm không cháy.",
        "Xôi nếp Tan Tú Lệ.",
        "Thịt sấy của người Thái."
      ],
      nghe: [
        "Dệt thổ cẩm."
      ]
    },
    songNgu: [
      { viet: "Đèo Khau Phạ", goc: "Khau Phạ", nghia: "“Sừng Trời” — một trong “tứ đại đỉnh đèo” của Việt Nam", mach: "nhaO", nguon: "Tư liệu văn hóa Người Thái — Lào Cai" },
      { viet: "Điệu xòe nắm tay nhau vòng tròn — đoàn kết", goc: "Khắm khen", nghia: "", mach: "leHoi", nguon: "Tư liệu văn hóa Người Thái — Lào Cai" },
      { viet: "Điệu xòe nâng khăn mời rượu — mến khách", goc: "Khắm khăn mời lẩu", nghia: "", mach: "leHoi", nguon: "Tư liệu văn hóa Người Thái — Lào Cai" },
      { viet: "Điệu xòe bốn phương trời đất", goc: "Phá xí", nghia: "", mach: "leHoi", nguon: "Tư liệu văn hóa Người Thái — Lào Cai" },
      { viet: "Điệu xòe tiến lùi — tình người gắn chặt", goc: "Đổn hôn", nghia: "", mach: "leHoi", nguon: "Tư liệu văn hóa Người Thái — Lào Cai" },
      { viet: "Điệu xòe tung khăn — niềm vui mùa lúa", goc: "Nhôm khăn", nghia: "", mach: "leHoi", nguon: "Tư liệu văn hóa Người Thái — Lào Cai" },
      { viet: "Điệu xòe vòng tròn vỗ tay — vui mừng gặp gỡ", goc: "Ỏm lọm tốp mư", nghia: "", mach: "leHoi", nguon: "Tư liệu văn hóa Người Thái — Lào Cai" },
      { viet: "Lễ cúng bản, cúng mường — tri ân tiền nhân", goc: "Xên bản Xên mường", nghia: "“Xên” trong tiếng Thái nghĩa là cúng", mach: "leHoi", nguon: "Tư liệu văn hóa Người Thái — Lào Cai" },
      { viet: "Vòng xòe đông người", goc: "Đại xòe", nghia: "", mach: "leHoi", nguon: "Tư liệu văn hóa Người Thái — Lào Cai" },
      { viet: "Áo chẽn trắng của phụ nữ Thái", goc: "Áo cóm", nghia: "", mach: "trangPhuc", nguon: "Tư liệu văn hóa Người Thái — Lào Cai" },
      { viet: "Khăn đội đầu thêu hoa văn của phụ nữ Thái", goc: "Khăn piêu", nghia: "", mach: "trangPhuc", nguon: "Tư liệu văn hóa Người Thái — Lào Cai" },
      { viet: "Kiểu búi tóc trên đỉnh đầu của phụ nữ đã có chồng", goc: "Tằng cẩu", nghia: "Nhìn kiểu búi tóc là biết người con gái đã có gia đình hay chưa", mach: "trangPhuc", nguon: "Tư liệu văn hóa Người Thái — Lào Cai" },
      { viet: "Dây xích bạc đeo bên hông", goc: "Xà tích", nghia: "", mach: "trangPhuc", nguon: "Tư liệu văn hóa Người Thái — Lào Cai" },
      { viet: "Cánh đồng lớn ở Nghĩa Lộ — quê hương của người Thái", goc: "Mường Lò", nghia: "“Mường” trong tiếng Thái là vùng đất, xứ sở", mach: "nhaO", nguon: "Tư liệu văn hóa Người Thái — Lào Cai" },
      { viet: "Con suối chảy qua thung lũng Mường Lò", goc: "Nậm Thia", nghia: "“Nậm” trong tiếng Thái là nước, suối", mach: "nhaO", nguon: "Tư liệu văn hóa Người Thái — Lào Cai" },
      { viet: "Hội hát giao duyên của trai gái Thái", goc: "Hạn khuống", nghia: "Di sản văn hóa phi vật thể quốc gia", mach: "leHoi", nguon: "Tư liệu văn hóa Người Thái — Lào Cai" },
      { viet: "Nhạc cụ hơi bằng tre, nứa của người Thái (có 6 loại)", goc: "Pí", nghia: "", mach: "danCa", nguon: "Tư liệu văn hóa Người Thái — Lào Cai" },
      { viet: "Hát dân ca truyền thống của người Thái", goc: "Khắp Thái", nghia: "“Khắp” là điệu hát dân gian, thường hát đối đáp giao duyên", mach: "danCa", nguon: "Tư liệu văn hóa Người Thái — Lào Cai" },
      { viet: "Gạo, cơm trong tiếng Thái", goc: "Khẩu", nghia: "Từ gốc chỉ gạo/cơm — gốc của nhiều tên món ăn từ lúa nếp", mach: "amThuc", nguon: "Tư liệu văn hóa Người Thái — Lào Cai" },
      { viet: "Giống lúa nếp nổi tiếng trồng ở Tú Lệ", goc: "Nếp Tan", nghia: "Nguyên liệu làm cốm Tú Lệ và xôi nếp Tan", mach: "amThuc", nguon: "Tư liệu văn hóa Người Thái — Lào Cai" },
      { viet: "Dệt vải, dệt thổ cẩm", goc: "Tằm phả", nghia: "“Tằm” là dệt, “phả” là vải trong tiếng Thái", mach: "nghe", nguon: "Tư liệu văn hóa Người Thái — Lào Cai" },
      /* 81 thuật ngữ bổ sung — chỉ nguồn Lào Cai (Cổng TTĐT tỉnh, Báo Lào Cai, nghệ nhân Nghĩa Lộ) */
      { viet: "Người Thái (tự gọi)", goc: "Tay", nghia: "", mach: "xungGoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Thái Trắng", goc: "Táy Khao", nghia: "", mach: "xungGoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Thái Đen", goc: "Táy Đăm", nghia: "", mach: "xungGoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Cặp gỗ chéo trên hai đầu hồi nhà sàn", goc: "Khau cút", nghia: "", mach: "nhaO", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn; Nghệ nhân Điêu Thị Xiêng, Nghĩa An, Nghĩa Lộ" },
      { viet: "Đòn nóc nhà", goc: "Pe bôn", nghia: "", mach: "nhaO", nguon: "Nghệ nhân Điêu Thị Xiêng, Nghĩa An, Nghĩa Lộ" },
      { viet: "Mai rùa (dáng hai đầu hồi khum)", goc: "Tụp cống", nghia: "", mach: "nhaO", nguon: "Nghệ nhân Điêu Thị Xiêng, Nghĩa An, Nghĩa Lộ" },
      { viet: "Cột sàn chính đặt bàn thờ", goc: "Hóng luông", nghia: "", mach: "nhaO", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Bàn thờ ma/tổ tiên trên cột hóng luông", goc: "Khô hóng", nghia: "", mach: "nhaO", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Khuy bạc hình con bướm trên áo cỏm", goc: "Mak pém", nghia: "", mach: "trangPhuc", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Cá nướng gập (đặc sản)", goc: "Pa pỉnh tộp", nghia: "", mach: "amThuc", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn; Báo Lào Cai" },
      { viet: "Cá sỉnh nướng", goc: "Pa khính pỉnh tộp", nghia: "", mach: "amThuc", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Thịt gà đồ xôi", goc: "Nhựa cậy mọ", nghia: "", mach: "amThuc", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Rêu đá vùi than (suối Thia)", goc: "Cay hin pho", nghia: "", mach: "amThuc", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Canh (nước canh)", goc: "Nậm", nghia: "", mach: "amThuc", nguon: "Cổng TTĐT tỉnh Lào Cai — Nậm pịa, Thái Mường Lò" },
      { viet: "Chất sền sệt trong ruột non bò/dê/trâu", goc: "Pịa", nghia: "", mach: "amThuc", nguon: "Cổng TTĐT tỉnh Lào Cai — Nậm pịa, Thái Mường Lò" },
      { viet: "Món đồ chấm/canh pịa", goc: "Nậm pịa", nghia: "", mach: "amThuc", nguon: "Cổng TTĐT tỉnh Lào Cai — Nậm pịa, Thái Mường Lò" },
      { viet: "Tiêu rừng (gia vị)", goc: "Mắc khén", nghia: "", mach: "amThuc", nguon: "Cổng TTĐT tỉnh Lào Cai — Nậm pịa, Thái Mường Lò" },
      { viet: "Gia vị hạt sẻn", goc: "Hạt sẻn", nghia: "", mach: "amThuc", nguon: "Cổng TTĐT tỉnh Lào Cai — Nậm pịa, Thái Mường Lò; Báo Lào Cai" },
      { viet: "Rau gia vị đặc trưng Mường Lò", goc: "Hắc nam", nghia: "", mach: "amThuc", nguon: "Báo Lào Cai" },
      { viet: "Châu chấu chiên giòn", goc: "Tôm bay", nghia: "", mach: "amThuc", nguon: "Báo Lào Cai" },
      { viet: "Thóc/gạo rang (lễ cơm mới)", goc: "Khẩu rang", nghia: "", mach: "amThuc", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Ma / thần linh", goc: "Phi", nghia: "", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Mường ma (thế giới ma/thần linh)", goc: "Mương phi", nghia: "", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Lễ cúng rừng", goc: "Xên đông", nghia: "Xã Hạnh Sơn, Văn Chấn; tổ chức 12 tháng Giêng âm lịch", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Lễ cúng nhà", goc: "Xên hươn", nghia: "", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Lễ hội xên lẩu nó", goc: "Xên lẩu nó", nghia: "", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Lễ hội xé then", goc: "Xé then", nghia: "", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Cúng vía", goc: "Tám khuôn", nghia: "", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Cúng ruộng", goc: "Tám tế na", nghia: "", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Cúng vía trâu", goc: "Tám khuôn quai", nghia: "", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Tết rằm tháng bảy (14/7 âm lịch)", goc: "Xíp xí", nghia: "", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Phên đan mắt cáo cắm đầu bản báo kiêng", goc: "Ta Leo", nghia: "", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Đồi rồng (rừng thiêng cúng xên đông)", goc: "Pu Loong", nghia: "", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Cây cổ thụ (nơi cúng xên đông)", goc: "Co loong", nghia: "", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Bài khấn cúng rừng", goc: "Tam Đông Xên", nghia: "", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Nơi linh hồn tổ tiên (hồn về Đẳm)", goc: "Đẳm", nghia: "", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Cúng người chết về Mường trời", goc: "Xống phi tai", nghia: "", mach: "leHoi", nguon: "NNƯT Lò Văn Biến, Cang Nà, Nghĩa Lộ" },
      { viet: "Thăm dò (bước 1 cưới)", goc: "Chỏm Pảu", nghia: "", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Đi ăn hỏi (bước 2)", goc: "Pay tham pạu", nghia: "", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Cắm lá trầu bé (bước 3)", goc: "Khắc mắc pu nơ", nghia: "", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Cắm lá trầu lớn (bước 4)", goc: "Khắt mắc pú luông", nghia: "", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Đón dâu (bước 5)", goc: "Tỏn pạu", nghia: "", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Tiệc đầu nhận lễ (bước 6)", goc: "Ngái hua păn trường khá", nghia: "", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Tục búi tóc trước lễ đón dâu", goc: "Khửn cảu", nghia: "", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Vía trên đầu", goc: "Khoăn hua", nghia: "", mach: "leHoi", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Xòe (nhảy múa)", goc: "Xe", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Nghệ thuật Xòe Thái" },
      { viet: "Xòe cổ", goc: "Xe cáu ké", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Nghệ thuật Xòe Thái" },
      { viet: "Thế chân kiễng nhún khiêm nhường", goc: "Tin xệt", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Nghệ thuật Xòe Thái" },
      { viet: "Thế chân kiễng dịch chuyển", goc: "Tin dống dông", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Nghệ thuật Xòe Thái" },
      { viet: "Bước đi nhún thẳng / bước đuổi", goc: "Tin xắp", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Nghệ thuật Xòe Thái" },
      { viet: "Bước đi ngang", goc: "Tin khoang", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Nghệ thuật Xòe Thái" },
      { viet: "Thế tay khua/vung", goc: "Tin khua", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Nghệ thuật Xòe Thái" },
      { viet: "Nhạc cụ gõ (bộ gõ xòe cổ)", goc: "Tăng bẳng", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Nghệ thuật Xòe Thái" },
      { viet: "Nhạc cụ gõ (quả lắc)", goc: "Mác hính", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Nghệ thuật Xòe Thái" },
      { viet: "Nhạc cụ ống tre", goc: "Bẳng bu", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Nghệ thuật Xòe Thái" },
      { viet: "Đàn tính tẩu", goc: "Tính tẩu", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Nghệ thuật Xòe Thái" },
      { viet: "Sáo một lỗ", goc: "Pí tót", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Sáo tình yêu (gọi nhau tâm tình)", goc: "Pí pặp", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn; Lớp truyền dạy văn hóa thị xã Nghĩa Lộ" },
      { viet: "Sáo ống rạ", goc: "Pí rạ", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Sáo pí ló", goc: "Pí ló", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Nghệ thuật Xòe Thái; Lớp truyền dạy văn hóa thị xã Nghĩa Lộ" },
      { viet: "Hát đối đáp (trai gái)", goc: "Khắp báo xao", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Chọi quả lẹ (trò chơi)", goc: "Tó mắc lẹ", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Tung còn", goc: "Tọt cón", nghia: "", mach: "danCa", nguon: "Tài liệu Xên bản Xên mường — Thái Mường Lò" },
      { viet: "Đẩy gậy", goc: "Tó tếch", nghia: "", mach: "danCa", nguon: "Tài liệu Xên bản Xên mường — Thái Mường Lò" },
      { viet: "Bắn nỏ", goc: "Bén nả", nghia: "", mach: "danCa", nguon: "Tài liệu Xên bản Xên mường — Thái Mường Lò" },
      { viet: "Kéo co", goc: "Lạ vai", nghia: "", mach: "danCa", nguon: "Tài liệu Xên bản Xên mường — Thái Mường Lò" },
      { viet: "Còn vòng", goc: "Cón vóng", nghia: "", mach: "danCa", nguon: "Tài liệu Xên bản Xên mường — Thái Mường Lò" },
      { viet: "Còn dây", goc: "Cón sai", nghia: "", mach: "danCa", nguon: "Tài liệu Xên bản Xên mường — Thái Mường Lò" },
      { viet: "Còn cuốn dây", goc: "Cón xổm", nghia: "", mach: "danCa", nguon: "Tài liệu Xên bản Xên mường — Thái Mường Lò" },
      { viet: "Rồng còn (quả còn mô phỏng rồng)", goc: "Luông còn", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Tiễn dặn người yêu (tình ca)", goc: "Xống trụ xôn xao", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn; Nghệ nhân Điêu Thị Xiêng — Khắp Thái Mường Lò" },
      { viet: "Chuyện kể bản mường (sử thi Thái Đen)", goc: "Quăm Tố Mương", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Sử thi Thái Đen", goc: "Táy pú sấc", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Cầm Hánh đánh giặc Cờ Vàng", goc: "Cầm Hánh Tạp sấc klơng", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Trời", goc: "Phạ", nghia: "", mach: "danCa", nguon: "Tài liệu Xên bản Xên mường — Thái Mường Lò" },
      { viet: "Chủ / chúa", goc: "Chảu", nghia: "", mach: "danCa", nguon: "Tài liệu Xên bản Xên mường — Thái Mường Lò" },
      { viet: "Xây dựng bản mường (bài hát kết lễ Xên)", goc: "Tành bản đa mướng", nghia: "", mach: "danCa", nguon: "Tài liệu Xên bản Xên mường — Thái Mường Lò" },
      { viet: "\"Sống rừng nuôi, chết rừng chôn\" (câu ca giữ rừng)", goc: "Tai pá phăng, nhăng pá liệng", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "\"Có vải mới thành mẹ\" (câu ví dệt vải)", goc: "Mí phải chăng pên ếm", nghia: "", mach: "danCa", nguon: "Cổng TTĐT tỉnh Lào Cai — Lễ Xên Đông, Hạnh Sơn, Văn Chấn" },
      { viet: "Câu khắp về khau cút: \"Khau cút vẽ vân xen / Đầu kèo vẽ vân én / Mái nhà xén bằng dui\"", goc: "Khau cút tẻm lai bua / Xinh dua tẻm lai én / Nhả ca bén tin con", nghia: "", mach: "danCa", nguon: "Nghệ nhân Điêu Thị Xiêng, Nghĩa An, Nghĩa Lộ" },
      { viet: "Câu nói cửa miệng: \"Nhìn nhà anh thấy bao hình lạ / Nhìn nhà chàng thấy lạ nhiều điều\"", goc: "Bớng hươn pánh pên táng lai đủ / Lăm bớng chảnh hươn chụ pên lák lai xương", nghia: "", mach: "danCa", nguon: "Nghệ nhân Điêu Thị Xiêng, Nghĩa An, Nghĩa Lộ" }
    ],
    quiz: [
      {
        cauHoi: "Người Thái ở Mường Lò còn gìn giữ bao nhiêu điệu xòe cổ?",
        dapAn: ["4", "5", "6", "8"],
        dapAnDung: 2,
        giaiThich: "6 điệu xòe cổ đã được khôi phục và truyền dạy."
      },
      {
        cauHoi: "“Khau Phạ” trong tiếng Thái có nghĩa là gì?",
        dapAn: ["“Sừng Trời”", "“Cổng Trời”", "“Núi Cao”", "“Suối Nguồn”"],
        dapAnDung: 0,
        giaiThich: "Đèo Khau Phạ là một trong “tứ đại đỉnh đèo”."
      },
      {
        cauHoi: "Khi múa xòe, cô gái Thái đeo thêm gì?",
        dapAn: ["Khăn đỏ dài quàng qua cổ", "Mũ lông công", "Vòng hoa", "Khăn xếp"],
        dapAnDung: 0,
        giaiThich: "Trang phục xòe gồm áo cóm trắng, khuy bạc, thắt lưng thổ cẩm xanh lục, váy dài, khăn piêu và khăn đỏ dài quàng cổ."
      },
      {
        cauHoi: "Cốm Tú Lệ được rang như thế nào?",
        dapAn: ["Chảo gang, lửa nhỏ, đảo liên tục", "Chảo nhôm lửa to", "Nồi đất hầm nhừ", "Rang cát nóng"],
        dapAnDung: 0,
        giaiThich: "Cách rang này giữ cốm xanh dẻo, mềm thơm, không cháy."
      }
    ],
    banDo: [
      { diem: "Nghĩa Lộ / Mường Lò", moTa: "Quê hương của Xòe Thái — Di sản UNESCO." },
      { diem: "Tú Lệ", moTa: "Nổi tiếng với cốm Tú Lệ và xôi nếp Tan." },
      { diem: "Văn Chấn", moTa: "Vùng đất Mường Lò “gạo trắng, nước trong”, nhà sàn bên suối Nậm Thia." }
    ]
  },

  {
    id: "hmong",
    ten: "Người H'Mông",
    vung: "[LC] Bắc Hà, Sa Pa (Lào Cai cũ) · [YB] Mù Cang Chải (Yên Bái cũ)",
    mauChuDao: "#c0272d",
    hoSo: {
      trangPhuc: [
        "H'Mông Hoa (Bắc Hà [LC]): đỏ rực rỡ chủ đạo, váy xòe xếp nếp dày, thêu hoa văn, chất liệu vải lanh.",
        "H'Mông Đen: tông chàm đen, kỹ thuật in sáp ong.",
        "Nguyên tắc: không trộn trang phục các nhóm.",
        "Trang phục nam H'Mông: áo đen cánh ngắn, quần chân què ống rộng, chít khăn trên đầu — giản dị, khỏe khoắn, tiện cho lao động trên nương cao."
      ],
      nhaO: [
        "Bản làng trên núi cao; gắn với ruộng bậc thang Mù Cang Chải [YB] — Di tích quốc gia đặc biệt (Quyết định 1954/QĐ-TTg, 31/12/2019), ruộng bậc thang duy nhất của Việt Nam đạt danh hiệu này; mùa lúa chín tháng 9–10."
      ],
      leHoi: [
        "Lễ hội Gầu Tào tổ chức mùng 1–15 tháng Giêng âm lịch trên đồi cao, cầu phúc (cầu con) hoặc cầu mệnh (cầu sức khỏe), có múa khèn.",
        "Lễ mừng cơm mới (Mù Cang Chải) là Di sản văn hóa phi vật thể quốc gia: cơm cúng nấu từ gạo mới bằng nồi mới, vật cúng là thịt lợn hoặc thịt gà, trên âu cơm cắm nhiều thìa; tạ ơn tổ tiên, mời gọi hồn lúa về nhà.",
        "Lễ cúng cây chè tổ — người Mông Suối Giàng: nghi lễ tạ ơn cây chè tổ ở Suối Giàng, nơi có những cây chè cổ thụ gắn bó lâu đời với đời sống của đồng bào Mông. Xem video lễ cúng ở ngay dưới đây."
      ],
      danCa: [
        "Khèn H'Mông gồm 6 ống trúc + bầu gỗ + lưỡi gà đồng; chỉ đàn ông múa khèn; dùng trong lễ hội Gầu Tào, cưới hỏi, chợ phiên.",
        "Nghệ thuật khèn của người H'Mông ở Mù Cang Chải – Trạm Tấu – Văn Chấn được ghi danh Di sản văn hóa phi vật thể quốc gia (năm 2023).",
        "Khèn và sáo là hai nhạc cụ gắn bó nhất với đời sống tinh thần của người Mông: tiếng khèn vang trong lễ hội, chợ phiên và những dịp vui của bản; tiếng sáo dìu dặt trong những khúc hát giao duyên. Xem 6 video khèn – sáo Mông ở ngay dưới đây."
      ],
      amThuc: [
        "Thắng cố (chợ Bắc Hà [LC] họp sáng Chủ nhật hằng tuần).",
        "Mận Tam Hoa.",
        "Rượu ngô."
      ],
      nghe: [
        "Xe lanh – dệt vải – nhuộm chàm – vẽ sáp ong (khung cửi đai lưng).",
        "Chạm khắc bạc (Sa Pa) là Di sản văn hóa phi vật thể quốc gia (31/10/2013) — vòng cổ, vòng tay, vòng vía (trừ tà), nhẫn tròn (người đeo còn độc thân); bạc là bùa hộ mệnh và của hồi môn.",
        "Nghệ thuật vẽ sáp ong trên vải của người H'Mông được ghi danh Di sản văn hóa phi vật thể quốc gia (năm 2023) — hoa văn được vẽ bằng sáp ong nóng chảy trước khi nhuộm chàm."
      ]
    },
    songNgu: [
      /* Tạm thời chỉ hiển thị tiếng Việt cho người H'Mông.
         Khi có tên gọi gốc đã kiểm chứng, thêm vào đây theo mẫu:
         { viet: "Đỉnh Fansipan", goc: "Hủa Xi Pan", nghia: "Tên gọi địa phương của đỉnh Fansipan", mach: "nhaO" } */
    ],
    quiz: [
      {
        cauHoi: "Ruộng bậc thang Mù Cang Chải có danh hiệu đặc biệt gì?",
        dapAn: ["Di tích quốc gia đặc biệt — duy nhất ở Việt Nam", "Di sản thế giới UNESCO", "Kỷ lục Guinness", "Di tích cấp tỉnh"],
        dapAnDung: 0,
        giaiThich: "Quyết định 1954/QĐ-TTg ngày 31/12/2019."
      },
      {
        cauHoi: "Lễ hội Gầu Tào tổ chức khi nào?",
        dapAn: ["Mùng 1–15 tháng Giêng âm lịch", "Rằm tháng Bảy", "Mùng 1 tháng Chạp", "Ngày Thìn tháng Giêng"],
        dapAnDung: 0,
        giaiThich: "Tổ chức trên đồi cao, cầu phúc hoặc cầu mệnh."
      },
      {
        cauHoi: "Khèn H'Mông gồm những bộ phận nào?",
        dapAn: ["6 ống trúc + bầu gỗ + lưỡi gà đồng", "5 ống nứa + bầu đất", "4 ống tre + hộp gỗ", "8 ống trúc + bầu đồng"],
        dapAnDung: 0,
        giaiThich: "Chỉ đàn ông múa khèn."
      },
      {
        cauHoi: "Trong lễ mừng cơm mới, cơm cúng phải nấu từ gì?",
        dapAn: ["Gạo mới, nồi mới", "Gạo cũ, nồi đồng", "Nếp cẩm, nồi đất", "Gạo tẻ, nồi nhôm"],
        dapAnDung: 0,
        giaiThich: "Lễ này là Di sản văn hóa phi vật thể quốc gia."
      }
    ],
    banDo: [
      { diem: "Bắc Hà", moTa: "Chợ phiên họp sáng Chủ nhật hằng tuần, nổi tiếng món thắng cố." },
      { diem: "Mù Cang Chải", moTa: "Ruộng bậc thang Di tích quốc gia đặc biệt; lễ mừng cơm mới." },
      { diem: "Sa Pa", moTa: "Nghề chạm khắc bạc — Di sản văn hóa phi vật thể quốc gia." }
    ]
  },

  {
    id: "dao-do",
    ten: "Người Dao Đỏ",
    vung: "[LC] Vùng núi cao, khu vực Sa Pa (Lào Cai cũ)",
    mauChuDao: "#a31621",
    hoSo: {
      trangPhuc: [
        "5 màu cơ bản, chủ đạo đỏ; áo dài tứ thân chàm/đen, thêu chỉ đỏ, nẹp cổ và ngực đính hạt cườm, cúc hoa bạc.",
        "Khăn vấn đầu của người Dao Đỏ được vấn rất cầu kỳ, là điểm nhận diện nổi bật. Sau lưng áo nam thêu “ấn Bàn Vương” — dấu ấn thiêng tưởng nhớ tổ tiên Bàn Vương."
      ],
      nhaO: [
        "Bản ở vùng núi cao (ví dụ khu vực Sa Pa [LC])."
      ],
      leHoi: [
        "Lễ cấp sắc (lễ trưởng thành của nam giới).",
        "Lễ Pút tồng (nhảy lửa, cụm Tả Phìn – Trung Chải – Ngũ Chỉ Sơn, đầu tháng Giêng, 11 bước nghi lễ). Đây là nghi lễ thiêng — giới thiệu trang trọng, không đưa vào trò chơi.",
        "Ở vùng Yên Bái cũ [YB] còn có lễ cấp sắc của người Dao Quần trắng ở xã Ngòi A (Văn Yên) và lễ cấp sắc 12 đèn của dòng họ Bàn ở xã Viễn Sơn (Văn Yên) — đều là nghi lễ thiêng, cần tìm hiểu trang trọng."
      ],
      danCa: [
        "Hát dân ca Dao trong lễ hội."
      ],
      amThuc: [],
      nghe: [
        "Làm giấy dó.",
        "Làm bạc (Mường Hum [LC]); chạm khắc bạc.",
        "Chữ Nôm Dao được người Dao dùng để ghi chép gia phả dòng họ và vẽ tranh thờ — là kho lưu giữ tri thức và tín ngưỡng truyền đời."
      ]
    },
    songNgu: [],
    quiz: [
      {
        cauHoi: "Trang phục Dao Đỏ chủ đạo màu gì?",
        dapAn: ["Đỏ", "Vàng", "Trắng", "Xanh lơ"],
        dapAnDung: 0,
        giaiThich: "5 màu cơ bản, chủ đạo đỏ; áo dài tứ thân chàm/đen thêu chỉ đỏ."
      },
      {
        cauHoi: "Nghề thủ công nào gắn với người Dao?",
        dapAn: ["Làm giấy dó và làm bạc", "Đúc đồng", "Làm gốm", "Dệt chiếu"],
        dapAnDung: 0,
        giaiThich: "Nghề giấy dó và làm bạc ở Mường Hum."
      },
      {
        cauHoi: "Lễ Pút tồng của người Dao Đỏ cần được nhìn nhận thế nào?",
        dapAn: ["Nghi lễ thiêng, giới thiệu trang trọng", "Trò chơi vui nhộn", "Tiết mục biểu diễn tự do", "Phong tục đã mai một"],
        dapAnDung: 0,
        giaiThich: "Lễ nhảy lửa đầu tháng Giêng với 11 bước nghi lễ, tuyệt đối tôn trọng."
      }
    ],
    banDo: [
      { diem: "Sa Pa", moTa: "Bản Dao Đỏ ở vùng núi cao; lễ cấp sắc và lễ Pút tồng." }
    ]
  },

  {
    id: "tay",
    ten: "Người Tày",
    vung: "[LC] Văn Bàn, Bảo Yên, Bảo Thắng, Sa Pa (Bản Hồ), Bắc Hà · [YB] Lục Yên, Yên Bình",
    mauChuDao: "#274b9f",
    hoSo: {
      trangPhuc: ["Trang phục Tày mang tông chàm giản dị, mộc mạc. Nữ mặc áo dài năm thân (slửa rì), đội khăn mỏ quạ. Nam mặc áo xẻ nách, quần chân què, khăn xếp kiểu chữ nhân."],
      nhaO: ["Người Tày ở nhà sàn — kiểu nhà sàn quen thuộc của các dân tộc vùng thung lũng ven sông, ven suối ở Tây Bắc."],
      leHoi: ["Lễ hội Lồng Tồng (xuống đồng) mở đầu năm mới, cầu mưa thuận gió hòa, mùa màng bội thu. Lồng Tồng Văn Bàn [LC] là Di sản văn hóa phi vật thể quốc gia. Mâm cỗ ngày hội có xôi ngũ sắc và trò ném còn vui nhộn."],
      danCa: ["Hát Then gắn liền với đàn tính — tiếng đàn và lời Then dẫn dắt các nghi lễ cầu an, cầu mùa. Nghi lễ Then của người Tày đã được UNESCO ghi danh Di sản văn hóa phi vật thể đại diện của nhân loại."],
      amThuc: ["Xôi ngũ sắc — món xôi nhiều màu từ lá cây rừng, không thể thiếu trong mâm cỗ lễ hội Lồng Tồng."],
      nghe: []
    },
    songNgu: [],
    quiz: [
      { cauHoi: "Lễ hội xuống đồng của người Tày tên là gì?", dapAn: ["Lồng Tồng", "Gầu Tào", "Roóng Poọc", "Xên bản Xên mường"], dapAnDung: 0, giaiThich: "Lồng Tồng nghĩa là xuống đồng, cầu mưa thuận gió hòa. Lồng Tồng Văn Bàn là Di sản văn hóa phi vật thể quốc gia." },
      { cauHoi: "Hát Then của người Tày đi cùng nhạc cụ nào và được vinh danh ra sao?", dapAn: ["Đàn tính — nghi lễ Then được UNESCO ghi danh", "Khèn — Di sản quốc gia", "Đàn môi — Di sản quốc gia", "Cồng chiêng — UNESCO ghi danh"], dapAnDung: 0, giaiThich: "Then gắn với đàn tính; nghi lễ Then được UNESCO ghi danh Di sản văn hóa phi vật thể đại diện của nhân loại." },
      { cauHoi: "Áo dài năm thân của phụ nữ Tày gọi là gì?", dapAn: ["Slửa rì", "Áo cóm", "Áo tứ thân", "Áo cánh ngắn"], dapAnDung: 0, giaiThich: "Nữ Tày mặc áo dài năm thân (slửa rì), đội khăn mỏ quạ, tông chàm giản dị." }
    ],
    banDo: [{ diem: "Văn Bàn", moTa: "Lễ hội Lồng Tồng — Di sản văn hóa phi vật thể quốc gia." }]
  },

  {
    id: "giay",
    ten: "Người Giáy",
    vung: "[LC] Sa Pa (Tả Van), Bát Xát, Bảo Thắng, Mường Khương (Lào Cai cũ)",
    mauChuDao: "#7a4fa3",
    hoSo: {
      trangPhuc: ["Phụ nữ Giáy mặc áo ngắn xẻ nách, quần chàm ống rộng (không mặc váy), quấn khăn vuông chàm, đeo vòng bạc và túi vải thêu bên hông."],
      nhaO: [],
      leHoi: ["Lễ hội Roóng Poọc tổ chức vào ngày Thìn tháng Giêng — “Roóng” nghĩa là xuống, “Poọc” là đồng ruộng: lễ hội xuống đồng cầu mùa. Roóng Poọc là Di sản văn hóa phi vật thể quốc gia (năm 2013). Trong hội, quả còn ném trúng vòng Nhật Nguyệt treo cao tới 30 m thì cả năm gặp may mắn; màu đỏ là màu may mắn của ngày hội."],
      danCa: [],
      amThuc: [],
      nghe: []
    },
    songNgu: [],
    quiz: [
      { cauHoi: "“Roóng Poọc” trong tiếng Giáy nghĩa là gì?", dapAn: ["Xuống đồng ruộng", "Lên nương", "Cúng rừng", "Mừng cơm mới"], dapAnDung: 0, giaiThich: "“Roóng” là xuống, “Poọc” là đồng ruộng — Roóng Poọc là lễ hội xuống đồng, Di sản văn hóa phi vật thể quốc gia (2013)." },
      { cauHoi: "Lễ hội Roóng Poọc tổ chức vào thời điểm nào?", dapAn: ["Ngày Thìn tháng Giêng", "Rằm tháng Bảy", "Tháng 6 âm lịch", "Ngày 30 Tết"], dapAnDung: 0, giaiThich: "Roóng Poọc mở hội vào ngày Thìn tháng Giêng, cầu cho mùa màng tốt tươi." },
      { cauHoi: "Trong hội Roóng Poọc, ném còn trúng vòng Nhật Nguyệt treo cao 30 m có ý nghĩa gì?", dapAn: ["Cả năm gặp may mắn", "Được mùa ngô", "Mưa thuận gió hòa ngay trong ngày", "Thắng cuộc thi hát"], dapAnDung: 0, giaiThich: "Ném trúng vòng Nhật Nguyệt được tin là điềm may mắn cho cả năm; màu đỏ là màu may mắn của ngày hội." }
    ],
    banDo: [{ diem: "Tả Van", moTa: "Bản Giáy ở thung lũng Mường Hoa, xã Tả Van, Sa Pa." }]
  },

  {
    id: "nung",
    ten: "Người Nùng",
    vung: "[LC] Mường Khương, Bắc Hà (Lào Cai cũ) — gồm Nùng Dín và Nùng Khen Lài",
    mauChuDao: "#5b3a8c",
    hoSo: {
      trangPhuc: ["Nùng Dín: trang phục nền tím than điểm hoa văn bạc; khăn vấn 2 lớp tạo hình sừng trâu — vì “con trâu là đầu cơ nghiệp”; khuy cổ áo bằng bạc hình bướm tượng trưng cho hạnh phúc; váy có hình chóp cụt.", "Nùng Khen Lài: ống tay áo có hoa văn — chính hoa văn ấy cho tên gọi “Khen Lài”; màu chàm trên trang phục tượng trưng cho lòng chung thủy của vợ chồng."],
      nhaO: ["Nhà sàn 3 tầng độc đáo: tầng dưới là gầm sàn, tầng giữa là sàn ở, tầng trên cùng là gác kho chứa lương thực."],
      leHoi: ["Lễ hội Lùng Tùng — lễ cầu mùa của người Nùng, mở đầu vụ sản xuất mới với ước vọng mưa thuận gió hòa."],
      danCa: ["Then và Sli — Sli là lối hát giao duyên của nam nữ hát đối đáp thành 2 bè, thường vang lên trong ngày hội và chợ phiên."],
      amThuc: [],
      nghe: []
    },
    songNgu: [],
    quiz: [
      { cauHoi: "Khăn vấn của phụ nữ Nùng Dín tạo hình gì và vì sao?", dapAn: ["Hình sừng trâu — “con trâu là đầu cơ nghiệp”", "Hình hoa ban — tượng trưng mùa xuân", "Hình mặt trăng — cầu may mắn", "Hình chim én — báo tin vui"], dapAnDung: 0, giaiThich: "Khăn vấn 2 lớp tạo hình sừng trâu, gắn với quan niệm con trâu là đầu cơ nghiệp của nhà nông." },
      { cauHoi: "Nhà sàn của người Nùng có cấu trúc ra sao?", dapAn: ["3 tầng: gầm sàn – sàn ở – gác kho", "2 tầng: sàn ở – mái", "1 tầng trên mặt đất", "4 tầng có tháp canh"], dapAnDung: 0, giaiThich: "Nhà sàn Nùng gồm gầm sàn, sàn ở và gác kho chứa lương thực ở trên cùng." },
      { cauHoi: "Màu chàm trên trang phục Nùng Khen Lài tượng trưng cho điều gì?", dapAn: ["Lòng chung thủy của vợ chồng", "Sự giàu có", "Sức khỏe dồi dào", "Mùa màng bội thu"], dapAnDung: 0, giaiThich: "Màu chàm tượng trưng cho lòng chung thủy vợ chồng; tên “Khen Lài” đến từ hoa văn trên ống tay áo." }
    ],
    banDo: [{ diem: "Mường Khương", moTa: "Vùng sinh sống của người Nùng Dín và Nùng Khen Lài." }]
  },

  {
    id: "ha-nhi",
    ten: "Người Hà Nhì",
    vung: "[LC] Bát Xát, xã Y Tý (Lào Cai cũ) — chiếm khoảng 60% dân số Y Tý",
    mauChuDao: "#8a6d1d",
    hoSo: {
      trangPhuc: ["Trang phục nữ Hà Nhì: áo cổ tròn, vạt áo cắt lượn hình tam giác; chiếc mũ được trang trí bằng đồng xu nhôm và những quả bông chỉ màu sặc sỡ. Khi lên nương, chị em đeo gùi có quai tết bằng lông đuôi ngựa — vừa làm đẹp, vừa để trừ tà."],
      nhaO: ["Nhà trình tường đất ở Y Tý: tường đất dày 40–60 cm nện thủ công, không dùng xi măng, 4 mái tạo hình chóp — nhìn từ xa, những ngôi nhà như những “hình nấm” khổng lồ. Nhà đất giữ ấm về mùa đông và mát mẻ về mùa hè. Ruộng bậc thang Y Tý lúa chín đẹp nhất từ cuối tháng 8 đến giữa tháng 9."],
      leHoi: ["Lễ Khu già già vào tháng 6 âm lịch, cầu mưa thuận gió hòa — là Di sản văn hóa phi vật thể quốc gia. Đây là nghi lễ thiêng, cần tìm hiểu trang trọng.", "Đầu xuân, người Hà Nhì làm lễ cúng rừng “gà ma do”: khi vào rừng thiêng phải đi chân đất để tỏ lòng thành kính với thần rừng. Đây là nghi lễ thiêng, giới thiệu trang trọng."],
      danCa: [],
      amThuc: [],
      nghe: []
    },
    songNgu: [],
    quiz: [
      { cauHoi: "Nhà trình tường của người Hà Nhì ở Y Tý có đặc điểm gì nổi bật?", dapAn: ["Tường đất dày 40–60 cm, không xi măng, nhìn xa như hình nấm", "Mái lợp ngói đỏ, tường gạch", "Nhà sàn gỗ 3 tầng", "Nhà xây bằng đá ong"], dapAnDung: 0, giaiThich: "Tường đất nện thủ công dày 40–60 cm, 4 mái hình chóp như hình nấm; ấm về đông, mát về hè." },
      { cauHoi: "Lễ Khu già già của người Hà Nhì diễn ra khi nào và cầu điều gì?", dapAn: ["Tháng 6 âm lịch — cầu mưa thuận gió hòa", "Tháng Giêng — cầu con", "Tháng 7 âm lịch — cầu mùa ngô", "Ngày 30 Tết — quét nhà trừ tà"], dapAnDung: 0, giaiThich: "Khu già già là Di sản văn hóa phi vật thể quốc gia, là nghi lễ thiêng cầu mưa thuận gió hòa." },
      { cauHoi: "Ruộng bậc thang Y Tý lúa chín đẹp nhất vào khoảng thời gian nào?", dapAn: ["Cuối tháng 8 – giữa tháng 9", "Tháng 3 – tháng 4", "Tháng 11 – tháng 12", "Tháng 5 – tháng 6"], dapAnDung: 0, giaiThich: "Cuối tháng 8 đến giữa tháng 9 là mùa lúa chín vàng rực ở Y Tý." }
    ],
    banDo: [{ diem: "Y Tý", moTa: "Bản Hà Nhì nhà trình tường như hình nấm; lễ Khu già già." }]
  },

  {
    id: "muong",
    ten: "Người Mường",
    vung: "[YB] Trấn Yên, xã Quy Mông (Yên Bái cũ)",
    mauChuDao: "#0e7a6d",
    hoSo: {
      trangPhuc: [],
      nhaO: [],
      leHoi: ["Múa mỡi là điệu múa truyền thống gắn với đời sống tâm linh của người Mường — điệu múa đang được khôi phục tại thôn Lập Thành, xã Quy Mông, huyện Trấn Yên [YB]."],
      danCa: ["Cồng chiêng là nhạc cụ thiêng và quen thuộc trong đời sống người Mường. Một dàn chiêng đủ bộ có 12 chiếc, tượng trưng cho 12 tháng trong năm."],
      amThuc: [],
      nghe: []
    },
    songNgu: [],
    quiz: [
      { cauHoi: "Dàn cồng chiêng đủ bộ của người Mường có bao nhiêu chiếc và tượng trưng cho điều gì?", dapAn: ["12 chiếc — 12 tháng trong năm", "9 chiếc — 9 vía", "7 chiếc — 7 ngày hội", "5 chiếc — ngũ hành"], dapAnDung: 0, giaiThich: "Dàn chiêng đủ bộ gồm 12 chiếc, tượng trưng cho 12 tháng trong năm." },
      { cauHoi: "Điệu múa truyền thống của người Mường ở Quy Mông (Trấn Yên) tên là gì?", dapAn: ["Múa mỡi", "Xòe Thái", "Múa khèn", "Múa sạp"], dapAnDung: 0, giaiThich: "Múa mỡi gắn với đời sống tâm linh, đang được khôi phục ở thôn Lập Thành, xã Quy Mông." },
      { cauHoi: "Người Mường trong app sinh sống chủ yếu ở đâu?", dapAn: ["Xã Quy Mông, huyện Trấn Yên [YB]", "Thị xã Sa Pa [LC]", "Huyện Bắc Hà [LC]", "Xã Y Tý [LC]"], dapAnDung: 0, giaiThich: "Cộng đồng Mường ở xã Quy Mông, huyện Trấn Yên — thuộc địa bàn Yên Bái cũ." }
    ],
    banDo: [{ diem: "Trấn Yên", moTa: "Người Mường ở Quy Mông với múa mỡi và cồng chiêng." }]
  },

  {
    id: "phu-la",
    ten: "Người Phù Lá",
    vung: "[LC] Bắc Hà, Mường Khương, Si Ma Cai (Lào Cai cũ) — sống ở lưng chừng núi cao, làm nương",
    mauChuDao: "#b3541e",
    hoSo: {
      trangPhuc: ["Trang phục nữ Phù Lá: áo ngắn chui đầu, cổ vuông, thêu hoa văn chỉ trắng và đỏ trên nền chàm; yếm sặc sỡ; dây xuyến bạc buông dài tới thắt lưng; đầu quấn khăn vuông đen hoặc chàm đính hạt cườm."],
      nhaO: [],
      leHoi: ["Ngày Tết của người Phù Lá: ngày 30 Tết, mọi nhà vào rừng lấy ngọn trúc về quét nhà và đặt lên bàn thờ tổ tiên — quét sạch những điều không may của năm cũ, đón năm mới sạch sẽ, an lành."],
      danCa: [],
      amThuc: [],
      nghe: ["Đàn ông Phù Lá giỏi làm yên ngựa — dịp Tết, họ mang yên ngựa ra chợ bán, vừa là nghề mưu sinh vừa là niềm tự hào khéo tay."]
    },
    songNgu: [],
    quiz: [
      { cauHoi: "Ngày 30 Tết, người Phù Lá vào rừng lấy gì về nhà?", dapAn: ["Ngọn trúc để quét nhà và đặt bàn thờ tổ tiên", "Cành đào để cắm bình", "Lá dong gói bánh", "Cây nêu để dựng sân"], dapAnDung: 0, giaiThich: "Ngọn trúc quét sạch điều xấu của năm cũ, đặt lên bàn thờ tổ tiên đón năm mới an lành." },
      { cauHoi: "Đàn ông Phù Lá nổi tiếng khéo tay với nghề gì?", dapAn: ["Làm yên ngựa mang bán chợ dịp Tết", "Chạm khắc bạc", "Đúc trống đồng", "Làm giấy dó"], dapAnDung: 0, giaiThich: "Làm yên ngựa là nghề giỏi của đàn ông Phù Lá, sản phẩm được mang ra chợ bán dịp Tết." },
      { cauHoi: "Điểm nhận diện trang phục nữ Phù Lá là gì?", dapAn: ["Áo ngắn chui đầu cổ vuông, hoa văn chỉ trắng/đỏ trên nền chàm, dây xuyến bạc dài tới thắt lưng", "Váy xòe xếp nếp đỏ rực", "Áo dài năm thân khăn mỏ quạ", "Khăn vấn hình sừng trâu"], dapAnDung: 0, giaiThich: "Áo cổ vuông nền chàm thêu chỉ trắng/đỏ, yếm sặc sỡ và dây xuyến bạc buông dài là nét riêng của phụ nữ Phù Lá." }
    ],
    banDo: [{ diem: "Si Ma Cai", moTa: "Vùng núi cao nơi người Phù Lá sinh sống và làm nương." }]
  },

  {
    id: "san-chay",
    ten: "Người Sán Chay (Cao Lan)",
    vung: "[YB] Yên Bình, Trấn Yên, Văn Yên (Yên Bái cũ) — hơn 10.000 người",
    mauChuDao: "#1f7a8c",
    hoSo: {
      trangPhuc: ["Trang phục Cao Lan: áo dài phối hai màu đen và nâu đỏ, cổ đứng, mặc cùng váy chàm. Ngày Tết, phụ nữ mặc áo dài nối thân, thắt lưng hồng – xanh, đeo vòng bạc và xà tích."],
      nhaO: [],
      leHoi: ["Lễ hội cầu mùa của người Sán Chay có múa trống và múa chim gâu — những điệu múa vui tươi gửi ước vọng mùa màng tốt tươi."],
      danCa: ["“Sinh ca” — lối hát giao duyên giữa nam và nữ — là sinh hoạt văn nghệ đặc sắc nhất của người Sán Chay, thường vang lên trong lễ hội và những đêm trăng."],
      amThuc: ["Ngày Tết, người Sán Chay gói bánh chưng tròn dài (khác bánh chưng vuông của người Kinh), cùng bánh gai và bánh mật — tất cả đều làm từ gạo nếp thơm dẻo."],
      nghe: []
    },
    songNgu: [],
    quiz: [
      { cauHoi: "Bánh chưng ngày Tết của người Sán Chay có hình dáng gì đặc biệt?", dapAn: ["Gói tròn dài, khác bánh vuông của người Kinh", "Gói hình tam giác", "Gói hình vuông nhỏ", "Không gói bánh chưng"], dapAnDung: 0, giaiThich: "Bánh chưng Sán Chay gói tròn dài; cùng với bánh gai, bánh mật đều làm từ gạo nếp." },
      { cauHoi: "“Sinh ca” của người Sán Chay là gì?", dapAn: ["Hát giao duyên nam nữ — sinh hoạt văn nghệ đặc sắc nhất", "Điệu múa trống ngày hội", "Bài cúng cầu mùa", "Trò chơi ném còn"], dapAnDung: 0, giaiThich: "Sinh ca là hát giao duyên nam nữ, nét văn nghệ đặc sắc nhất của người Sán Chay." },
      { cauHoi: "Trong lễ hội cầu mùa của người Sán Chay có những điệu múa nào?", dapAn: ["Múa trống và múa chim gâu", "Múa khèn và múa sạp", "Múa mỡi và múa xòe", "Múa lân và múa rồng"], dapAnDung: 0, giaiThich: "Múa trống và múa chim gâu là hai điệu múa vui tươi trong lễ hội cầu mùa." }
    ],
    banDo: [{ diem: "Yên Bình", moTa: "Vùng sinh sống của hơn 10.000 người Sán Chay (Cao Lan)." }]
  },

  {
    id: "bo-y",
    ten: "Người Bố Y (Tu Dí)",
    vung: "[LC] Mường Khương (Lào Cai cũ) — gần 2.000 người, một trong 16 dân tộc rất ít người ở Việt Nam",
    mauChuDao: "#8c2d4f",
    hoSo: {
      trangPhuc: ["Trang phục nữ Bố Y thay đổi theo độ tuổi qua chiếc khăn đội đầu với 3 kiểu: chưa chồng đội khăn thêu hoa văn; có chồng đội khăn chàm trơn; phụ nữ trung niên đội khăn chàm thô. Áo gồm áo trong và áo ngoài bằng vải lanh, tay áo thêu đôi bướm đối xứng, tạp dề thêu hoa mẫu đơn hồng, váy hở 2 mảnh.", "Trang phục nam giản dị với áo cổ viền tứ thân. Có một điều đặc biệt: chú rể Bố Y chỉ mặc áo dài đúng 2 lần trong đời — ngày cưới và khi nhắm mắt xuôi tay."],
      nhaO: ["Nhà đất trình tường 3 gian, có sàn gác để cất giữ lương thực — kiểu nhà gắn với đời sống nông nghiệp vùng biên giới Mường Khương."],
      leHoi: [],
      danCa: [],
      amThuc: [],
      nghe: []
    },
    songNgu: [],
    quiz: [
      { cauHoi: "Chú rể người Bố Y mặc áo dài mấy lần trong đời?", dapAn: ["Đúng 2 lần: ngày cưới và khi qua đời", "Mỗi dịp Tết một lần", "Chỉ 1 lần duy nhất ngày cưới", "Hằng ngày khi ra đồng"], dapAnDung: 0, giaiThich: "Áo dài của chú rể Bố Y chỉ được mặc 2 lần trong đời: ngày cưới và khi nhắm mắt xuôi tay." },
      { cauHoi: "Khăn đội đầu của phụ nữ Bố Y cho biết điều gì?", dapAn: ["Độ tuổi và tình trạng hôn nhân qua 3 kiểu khăn", "Sự giàu nghèo của gia đình", "Nghề nghiệp của người đội", "Dòng họ của người đội"], dapAnDung: 0, giaiThich: "Chưa chồng: khăn thêu hoa văn; có chồng: khăn chàm trơn; trung niên: khăn chàm thô." },
      { cauHoi: "Người Bố Y thuộc nhóm dân tộc nào ở Việt Nam?", dapAn: ["Một trong 16 dân tộc rất ít người, gần 2.000 người ở Mường Khương", "Dân tộc đông nhất tỉnh", "Dân tộc chỉ có ở Yên Bái cũ", "Dân tộc mới di cư đến"], dapAnDung: 0, giaiThich: "Bố Y (Tu Dí) là một trong 16 dân tộc rất ít người ở Việt Nam, sinh sống ở Mường Khương [LC]." }
    ],
    banDo: [{ diem: "Mường Khương", moTa: "Quê hương của người Bố Y — dân tộc rất ít người." }]
  },

  {
    id: "la-chi",
    ten: "Người La Chí (Cù Tê)",
    vung: "[LC] Bắc Hà (xã Nậm Khánh — đông nhất), Mường Khương, Si Ma Cai (Lào Cai cũ) — dân số ít nhất huyện Bắc Hà",
    mauChuDao: "#3f7a3a",
    hoSo: {
      trangPhuc: ["Trang phục La Chí bằng vải chàm tự dệt, điểm hoa văn ghép vải đỏ và tím trên nền chàm — giản dị mà nổi bật giữa núi rừng."],
      nhaO: ["Bản La Chí có nhà sàn 3 gian để ở, liền kề là nhà đất làm bếp. Bàn thờ tổ tiên được đặt trang trọng ở gian lớn nhất của ngôi nhà."],
      leHoi: ["Lễ hội tháng 7 âm lịch là hội lớn nhất trong năm của người La Chí — dịp trai gái trong bản cùng hát ni ca giao duyên, vui hội sau mùa nương rẫy."],
      danCa: ["Hát ni ca là làn điệu giao duyên của người La Chí. Nhạc cụ có trống, chiêng, đàn tính 3 dây và đàn môi làm từ lá cây."],
      amThuc: [],
      nghe: ["Phụ nữ La Chí tự trồng bông – dệt vải – nhuộm chàm – may thêu, hoàn toàn bằng tay, từ sợi bông trên nương đến tấm áo mặc hằng ngày."]
    },
    songNgu: [],
    quiz: [
      { cauHoi: "Hội lớn nhất trong năm của người La Chí diễn ra khi nào?", dapAn: ["Tháng 7 âm lịch", "Tháng Giêng", "Tháng 6 âm lịch", "Ngày 30 Tết"], dapAnDung: 0, giaiThich: "Lễ hội tháng 7 âm lịch là hội lớn nhất năm, trai gái hát ni ca giao duyên." },
      { cauHoi: "Đàn môi của người La Chí làm từ chất liệu gì đặc biệt?", dapAn: ["Lá cây", "Đồng", "Tre già", "Sừng trâu"], dapAnDung: 0, giaiThich: "Bên cạnh trống, chiêng, đàn tính 3 dây, người La Chí còn có đàn môi làm từ lá cây." },
      { cauHoi: "Chuỗi công việc thủ công nào do phụ nữ La Chí làm hoàn toàn bằng tay?", dapAn: ["Trồng bông – dệt vải – nhuộm chàm – may thêu", "Làm bạc – đúc đồng – chạm khắc", "Làm giấy dó – vẽ tranh thờ", "Rèn dao – làm yên ngựa"], dapAnDung: 0, giaiThich: "Từ sợi bông trên nương đến tấm áo, phụ nữ La Chí tự làm mọi khâu hoàn toàn thủ công." }
    ],
    banDo: [{ diem: "Nậm Khánh (Bắc Hà)", moTa: "Nơi người La Chí sinh sống đông nhất." }]
  },

  {
    id: "kinh",
    ten: "Người Kinh",
    vung: "TP Yên Bái, TP Lào Cai, các thị trấn và trung tâm huyện trong tỉnh",
    mauChuDao: "#6b7280",
    hoSo: {
      trangPhuc: [],
      nhaO: ["Cộng đồng người Kinh tập trung ở các đô thị, trung tâm hành chính – thương mại – cửa khẩu của tỉnh Lào Cai mới như TP Yên Bái, TP Lào Cai và các thị trấn. Thầy cô đang biên soạn thêm nội dung chi tiết cho hồ sơ này."],
      leHoi: [],
      danCa: [],
      amThuc: [],
      nghe: []
    },
    songNgu: [],
    quiz: [
      { cauHoi: "Cộng đồng người Kinh ở tỉnh Lào Cai mới tập trung chủ yếu ở đâu?", dapAn: ["Đô thị, trung tâm hành chính – thương mại – cửa khẩu", "Chỉ ở bản làng núi cao", "Chỉ ở vùng biên giới", "Chỉ ở thung lũng Mường Lò"], dapAnDung: 0, giaiThich: "Người Kinh tập trung ở TP Yên Bái, TP Lào Cai, các thị trấn và trung tâm huyện — nơi có hoạt động hành chính, thương mại, cửa khẩu." },
      { cauHoi: "Tỉnh Lào Cai mới có khoảng bao nhiêu thành phần dân tộc cùng sinh sống?", dapAn: ["33–34 dân tộc", "5 dân tộc", "13 dân tộc", "54 dân tộc"], dapAnDung: 0, giaiThich: "Lào Cai mới là mái nhà chung của 33–34 thành phần dân tộc; app giới thiệu chi tiết 13 dân tộc tiêu biểu." },
      { cauHoi: "Hồ sơ Người Kinh trong app hiện ở trạng thái nào?", dapAn: ["Đang được thầy cô biên soạn thêm", "Đã đầy đủ 6 mạch", "Không có trong app", "Chỉ có trong trò chơi"], dapAnDung: 0, giaiThich: "Thầy cô đang biên soạn thêm nội dung chi tiết cho hồ sơ Người Kinh." }
    ],
    banDo: [{ diem: "TP Lào Cai", moTa: "Trung tâm hành chính – thương mại – cửa khẩu quốc tế của tỉnh." }, { diem: "TP Yên Bái", moTa: "Thủ phủ của tỉnh Lào Cai mới sau sáp nhập." }]
  }
];

/* ---------------------------------------------------------------------
   CÁC ĐIỂM TRÊN BẢN ĐỒ MINH HỌA TỈNH LÀO CAI MỚI
   x, y là tọa độ tương đối (%) trên sơ đồ minh họa — không theo tỉ lệ thật.
   danTocId: mã dân tộc có hồ sơ trong app (null = hồ sơ đang được bổ sung).
   --------------------------------------------------------------------- */
const DIEM_BAN_DO = [
  { id: "y-ty",        ten: "Y Tý",              vungCu: "[LC]", x: 25, y: 21, danTocId: "ha-nhi",  danTocTen: "Người Hà Nhì (khoảng 60% dân số), Người H'Mông, Người Dao", viTri: "Vùng núi cao biên giới phía tây bắc, huyện Bát Xát — sát biên giới Việt – Trung, độ cao trên 2.000 m.", noiBat: "Nhà trình tường đất của người Hà Nhì dày 40–60 cm, nhìn xa như hình nấm — ấm về đông, mát về hè. Ruộng bậc thang Y Tý lúa chín đẹp nhất cuối tháng 8 – giữa tháng 9; lễ Khu già già tháng 6 âm lịch là Di sản văn hóa phi vật thể quốc gia." },
  { id: "sa-pa",       ten: "Sa Pa",             vungCu: "[LC]", x: 34, y: 38, danTocId: "hmong", danTocTen: "Người H'Mông, Người Dao Đỏ, Người Tày, Người Giáy", viTri: "Thị xã vùng cao phía tây tỉnh, dưới chân dãy Hoàng Liên Sơn — nơi có đỉnh Fansipan 3.147,3 m, “nóc nhà Đông Dương”.", noiBat: "Chạm khắc bạc Sa Pa là Di sản văn hóa phi vật thể quốc gia. Ruộng bậc thang thung lũng Mường Hoa, chợ phiên vùng cao và những bản Dao Đỏ ở vùng núi cao tạo nên bức tranh Tây Bắc rực rỡ." },
  { id: "bac-ha",      ten: "Bắc Hà",            vungCu: "[LC]", x: 52, y: 28, danTocId: "hmong", danTocTen: "Người H'Mông Hoa, Người Tày, Người Dao, Người Nùng", viTri: "Cao nguyên phía đông bắc tỉnh, huyện Bắc Hà — “cao nguyên trắng” với hoa mận nở trắng mỗi độ xuân về.", noiBat: "Chợ phiên Bắc Hà họp sáng Chủ nhật hằng tuần, nổi tiếng món thắng cố. Trang phục H'Mông Hoa đỏ rực rỡ, váy xòe xếp nếp dày, thêu hoa văn tinh xảo." },
  { id: "mu-cang-chai",ten: "Mù Cang Chải",      vungCu: "[YB]", x: 45, y: 69, danTocId: "hmong", danTocTen: "Người H'Mông, Người Thái", viTri: "Huyện vùng cao phía tây nam, dưới chân dãy Hoàng Liên Sơn — đến được phải qua đèo Khau Phạ, một trong “tứ đại đỉnh đèo” của Việt Nam.", noiBat: "Ruộng bậc thang Mù Cang Chải là Di tích quốc gia đặc biệt — duy nhất của Việt Nam đạt danh hiệu này (Quyết định 1954/QĐ-TTg, 31/12/2019). Lễ mừng cơm mới của người H'Mông là Di sản văn hóa phi vật thể quốc gia." },
  { id: "tu-le",       ten: "Tú Lệ",             vungCu: "[YB]", x: 55, y: 73, danTocId: "thai",  danTocTen: "Người Thái, Người H'Mông", viTri: "Xã vùng cao thuộc huyện Văn Chấn, nằm trong thung lũng xanh dưới chân đèo Khau Phạ.", noiBat: "Cốm Tú Lệ xanh dẻo thơm làm từ nếp Tan non — rang trên chảo gang lửa nhỏ, đảo liên tục, giã bằng cối. Xôi nếp Tan Tú Lệ trứ danh khắp vùng Tây Bắc." },
  { id: "van-chan",    ten: "Văn Chấn",          vungCu: "[YB]", x: 70, y: 81, danTocId: "thai",  danTocTen: "Người Thái, Người H'Mông, Người Kinh", viTri: "Huyện miền núi phía nam, ôm trọn cánh đồng Mường Lò — một trong bốn cánh đồng lớn nhất Tây Bắc.", noiBat: "Đất Mường Lò “gạo trắng, nước trong”, nhà sàn gỗ soi bóng bên suối Nậm Thia và những guồng nước quay đều. Trên núi cao còn có vùng chè cổ thụ Suối Giàng trăm tuổi." },
  { id: "nghia-lo",    ten: "Nghĩa Lộ / Mường Lò", vungCu: "[YB]", x: 59, y: 89, danTocId: "thai", danTocTen: "Người Thái, Người Kinh, Người H'Mông", viTri: "Thị xã nằm giữa thung lũng Mường Lò rộng lớn, bên dòng suối Nậm Thia hiền hòa.", noiBat: "Quê hương của Xòe Thái — Di sản văn hóa phi vật thể đại diện của nhân loại được UNESCO ghi danh. Nơi đây còn gìn giữ lễ Xên bản Xên mường và Hội Hạn khuống giao duyên của người Thái." },
  { id: "van-ban",     ten: "Văn Bàn",           vungCu: "[LC]", x: 48, y: 52, danTocId: "tay",   danTocTen: "Người Tày, Người H'Mông, Người Dao", viTri: "Huyện phía nam của Lào Cai cũ, trải dọc thung lũng sông Hồng dưới chân dãy núi Hoàng Liên Sơn.", noiBat: "Lễ hội Lồng Tồng (xuống đồng) của người Tày ở Văn Bàn là Di sản văn hóa phi vật thể quốc gia — mâm cỗ có xôi ngũ sắc, hội có ném còn và hát Then đàn tính." },
  { id: "ta-van",      ten: "Tả Van",            vungCu: "[LC]", x: 38, y: 44, danTocId: "giay",  danTocTen: "Người Giáy, Người H'Mông, Người Dao Đỏ", viTri: "Xã thuộc thị xã Sa Pa, nằm yên bình trong thung lũng Mường Hoa bên dòng suối Mường Hoa.", noiBat: "Bản Giáy Tả Van với trang phục áo ngắn xẻ nách, quần chàm ống rộng và túi vải thêu. Lễ hội Roóng Poọc ngày Thìn tháng Giêng là Di sản văn hóa phi vật thể quốc gia (2013)." },
  { id: "muong-khuong",ten: "Mường Khương",      vungCu: "[LC]", x: 63, y: 13, danTocId: "nung",  danTocIds: ["nung", "bo-y", "la-chi", "phu-la"], danTocTen: "Người Nùng, Người Bố Y, Người La Chí, Người Phù Lá, Người H'Mông", viTri: "Huyện biên giới phía bắc tỉnh, vùng núi cao sát biên giới Việt – Trung.", noiBat: "Mường Khương là mái nhà chung của nhiều dân tộc ít người: Nùng với nhà sàn 3 tầng, Bố Y — một trong 16 dân tộc rất ít người ở Việt Nam, cùng La Chí và Phù Lá với những bản làng lưng chừng núi." },
  { id: "si-ma-cai",   ten: "Si Ma Cai",         vungCu: "[LC]", x: 68, y: 22, danTocId: "phu-la", danTocIds: ["phu-la", "la-chi"], danTocTen: "Người Phù Lá, Người La Chí, Người H'Mông", viTri: "Huyện vùng cao biên giới phía đông bắc, nằm trên cao nguyên đá và những sườn núi dốc.", noiBat: "Người Phù Lá sống ở lưng chừng núi cao, làm nương; đàn ông giỏi làm yên ngựa bán chợ dịp Tết. Người La Chí ở Nậm Khánh gần đó là cộng đồng ít dân nhất vùng Bắc Hà." },
  { id: "tran-yen",    ten: "Trấn Yên",          vungCu: "[YB]", x: 76, y: 78, danTocId: "muong", danTocIds: ["muong", "san-chay"], danTocTen: "Người Mường, Người Sán Chay, Người Kinh", viTri: "Huyện phía đông nam của Yên Bái cũ, vùng đồi núi thấp ven sông Hồng.", noiBat: "Thôn Lập Thành, xã Quy Mông đang khôi phục điệu múa mỡi tâm linh của người Mường với dàn cồng chiêng 12 chiếc tượng trưng 12 tháng. Nơi đây cũng có cộng đồng Sán Chay với hát sinh ca giao duyên." },
  { id: "yen-binh",    ten: "Yên Bình",          vungCu: "[YB]", x: 85, y: 68, danTocId: "san-chay", danTocTen: "Người Sán Chay (Cao Lan), Người Kinh, Người Tày", viTri: "Huyện phía đông của Yên Bái cũ, ôm bờ hồ Thác Bà — một trong những hồ nhân tạo lớn nhất Việt Nam.", noiBat: "Hơn 10.000 người Sán Chay (Cao Lan) sinh sống quanh vùng Yên Bình — nổi tiếng với hát sinh ca giao duyên, bánh chưng gói tròn dài ngày Tết và lễ hội cầu mùa có múa trống, múa chim gâu." },
  { id: "tp-lao-cai",  ten: "TP Lào Cai",        vungCu: "[LC]", x: 44, y: 31, danTocId: "kinh",  danTocTen: "Người Kinh và nhiều dân tộc anh em", viTri: "Thành phố biên giới bên bờ sông Hồng, nơi có cửa khẩu quốc tế Lào Cai – Hà Khẩu.", noiBat: "Trung tâm hành chính – thương mại – cửa khẩu của vùng Lào Cai cũ, nơi cộng đồng người Kinh sinh sống đông đúc cùng nhiều dân tộc anh em, tạo nên đời sống đô thị biên giới sôi động." },
  { id: "tp-yen-bai",  ten: "TP Yên Bái",         vungCu: "[YB]", x: 81, y: 86, danTocId: "kinh",  danTocTen: "Người Kinh và nhiều dân tộc anh em", viTri: "Thành phố bên sông Hồng ở phía đông nam tỉnh — thủ phủ của tỉnh Lào Cai mới sau sáp nhập.", noiBat: "Thủ phủ tỉnh Lào Cai mới, trung tâm hành chính – thương mại của vùng Yên Bái cũ, là nơi hội tụ đời sống đô thị và văn hóa của nhiều dân tộc trong tỉnh." }
];

/* Nhãn hiển thị của 6 mạch kiến thức trong hồ sơ văn hóa */
const NHAN_MACH = {
  trangPhuc: "Trang phục",
  nhaO: "Nhà ở",
  leHoi: "Lễ hội & phong tục",
  danCa: "Dân ca & nhạc cụ",
  amThuc: "Ẩm thực",
  nghe: "Nghề thủ công"
};
const THU_TU_MACH = ["trangPhuc", "nhaO", "leHoi", "danCa", "amThuc", "nghe"];

/* Từ vựng tiếng Mông cho Góc đa ngữ — bảng 3 cột do thầy gửi (ảnh chụp
   bảng từ, 22/11/2026), nhập đúng từng chữ, KHÔNG tự sửa hay đoán thêm:
   viet = chữ tiếng Việt, doc = phiên âm (cách đọc), mong = chữ Mông.
   mach = nhóm chủ đề, khớp 6 mạch kiến thức như thuật ngữ tiếng Thái. */
const TU_VUNG_MONG = [
  /* Nhóm quần áo (trangPhuc) */
  { viet: "Áo (cả áo con trai con gái)", doc: "Thoo", mong: "Yao", mach: "trangPhuc", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  { viet: "Quần", doc: "Lu trì", mong: "Tsix", mach: "trangPhuc", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  { viet: "Váy", doc: "C-lày-ta", mong: "Taz", mach: "trangPhuc", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  { viet: "Tà dề", doc: "C-lày xế", mong: "Qêr", mach: "trangPhuc", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  { viet: "Khăn quấn cho phụ nữ", doc: "Trụ pủa (1) - só - phủa (2)", mong: "Fuôv", mach: "trangPhuc", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  { viet: "Mũ cho nam", doc: "Lu mỏ", mong: "Luz maov", mach: "trangPhuc", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  { viet: "Vòng cổ", doc: "Lú phầu", mong: "Pâux", mach: "trangPhuc", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  /* Nhóm nhà (nhaO) */
  { viet: "Nhà", doc: "Lú trế", mong: "Luz tsêr", mach: "nhaO", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  { viet: "Cửa nhà", doc: "Khó trốmgs (đọc kiểu ngọng)", mong: "Khaor tsôngx", mach: "nhaO", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  { viet: "Cửa sổ", doc: "Khó trày", mong: "Khaor tsayx", mach: "nhaO", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  { viet: "Nhà bếp", doc: "Trế mó", mong: "Tsêr mor", mach: "nhaO", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  { viet: "Giường", doc: "Trăng khùa", mong: "Trăngx", mach: "nhaO", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  /* Nhóm lễ hội (leHoi) */
  { viet: "Tết", doc: "Cla - póo", mong: "Tsaz", mach: "leHoi", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  { viet: "Lễ hội mùa xuân", doc: "Lảy poo", mong: "Gâux taol", mach: "leHoi", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  { viet: "Lễ cúng cơm mới", doc: "Ua mó bờ-lê tra", mong: "Naox mor blêx yaz", mach: "leHoi", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  { viet: "Lễ cúng ốm đau", doc: "Ua nênh", mong: "Uôz nênhz", mach: "leHoi", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  /* Nhóm nhạc (danCa) */
  { viet: "Thổi sáo", doc: "Trú trang", mong: "Yur trangx", mach: "danCa", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  { viet: "Thổi khèn", doc: "Trú kêng", mong: "Yur kênx", mach: "danCa", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  { viet: "Hát dân ca", doc: "Hà lù tra", mong: "Hax lul txax", mach: "danCa", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  /* Nhóm ẩm thực (amThuc) */
  { viet: "Gạo", doc: "Tra", mong: "Jaz", mach: "amThuc", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  { viet: "Cơm", doc: "Mó", mong: "Mor", mach: "amThuc", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  { viet: "Cơm tẻ", doc: "Mó trua", mong: "Mor chuaz", mach: "amThuc", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  { viet: "Cơm nếp", doc: "Mó bờ-lầu", mong: "Mor blâuv", mach: "amThuc", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  { viet: "Bánh dày", doc: "Pá túa", mong: "Par tuôr", mach: "amThuc", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  /* Nhóm nghề (nghe) */
  { viet: "Làm nương", doc: "Ua tê", mong: "Uôz têz", mach: "nghe", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  { viet: "Làm ruộng", doc: "Ua láa", mong: "Uôz lax", mach: "nghe", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 22/11/2026)" },
  /* Nhóm Người & gia đình (nguoi) — bổ sung từ tài liệu bồi dưỡng Tiếng Hmông, Trường CĐSP Lào Cai */
  { viet: "Ông", doc: "", mong: "Zơưv (Zơưs)", mach: "nguoi", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Bà", doc: "", mong: "Pus (Pos)", mach: "nguoi", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Bác", doc: "", mong: "Lâul (Txir hloz)", mach: "nguoi", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Bố", doc: "", mong: "Txair (Txir, vaiv)", mach: "nguoi", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Mẹ", doc: "", mong: "Nav (Niêv)", mach: "nguoi", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Chú", doc: "", mong: "Txir nzơưv", mach: "nguoi", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Cô", doc: "", mong: "Pux nhangx (Fâux)", mach: "nguoi", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Dì (em mẹ)", doc: "", mong: "Nav hluôs (Niêv hluôs)", mach: "nguoi", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Cha mẹ", doc: "", mong: "Nav txir", mach: "nguoi", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Ông bà", doc: "", mong: "Pux zơv", mach: "nguoi", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Anh", doc: "", mong: "Tix lâul", mach: "nguoi", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Chị dâu", doc: "", mong: "Nav tix", mach: "nguoi", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Cháu (con, trẻ con)", doc: "", mong: "Mêr nhuôs", mach: "nguoi", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Các chị", doc: "", mong: "Puô muôv (Chaor muôv)", mach: "nguoi", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Trưởng thôn", doc: "", mong: "Tsưr jaol", mach: "nguoi", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Giáo viên", doc: "", mong: "Thayx zaoz", mach: "nguoi", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Cô giáo", doc: "", mong: "Cô zaoz", mach: "nguoi", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Chủ tịch hội nông dân", doc: "", mong: "Tsưr shix nôngx jênhx", mach: "nguoi", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  /* Nhóm Đại từ & giao tiếp (giaoTiep) — bổ sung từ tài liệu bồi dưỡng Tiếng Hmông, Trường CĐSP Lào Cai */
  { viet: "Tôi", doc: "", mong: "Cur", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Mình", doc: "", mong: "Zul", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Anh/chị (bạn)", doc: "", mong: "Caox", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Bạn", doc: "", mong: "Bơưl", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Chúng tôi", doc: "", mong: "Pêz chaor (Pêz)", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Ai", doc: "", mong: "Lênhx tưs", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Vâng", doc: "", mong: "Ơx (Ưx)", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Cảm ơn", doc: "", mong: "Uô tsâus (Cangr cxênhx)", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Đồng ý", doc: "", mong: "Uô lês", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Thông cảm", doc: "", mong: "Thôngz cangr", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Khỏe không", doc: "", mong: "Nhaoz jông tsis jông", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Đi đâu", doc: "", mong: "Môngl hair tưs", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Tên", doc: "", mong: "Bês", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Bao nhiêu tuổi", doc: "", mong: "Pux tsơưs shông", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Hỏi", doc: "", mong: "Nôngs", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Biết", doc: "", mong: "Pâuz", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Có", doc: "", mong: "Muôx", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Không", doc: "", mong: "Tsis", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Được", doc: "", mong: "Tâus", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Và", doc: "", mong: "Haz", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Với, cùng", doc: "", mong: "Thôngx", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Là", doc: "", mong: "Zaos", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Đây", doc: "", mong: "Nor", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Ở", doc: "", mong: "Nhaoz", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Đến", doc: "", mong: "Tuôx", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Đến muộn", doc: "", mong: "Tuôx lis", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Vì", doc: "", mong: "Vêv", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Cho tôi", doc: "", mong: "Khơư cur", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Giúp đỡ", doc: "", mong: "Pangz mangx", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Làm bạn đường", doc: "", mong: "Uô cur luôk", mach: "giaoTiep", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  /* Nhóm Động từ & đời sống (doiSong) — bổ sung từ tài liệu bồi dưỡng Tiếng Hmông, Trường CĐSP Lào Cai */
  { viet: "Đi", doc: "", mong: "Môngl (Mul, Môngk)", mach: "doiSong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Đi chơi", doc: "", mong: "Môngl uô sik", mach: "doiSong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Chơi (thăm)", doc: "", mong: "Ndis", mach: "doiSong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Đang", doc: "", mong: "Tsênhl", mach: "doiSong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Về", doc: "", mong: "Lul", mach: "doiSong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Chạy", doc: "", mong: "Đha", mach: "doiSong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Thẳng đến", doc: "", mong: "Ndangx đreiv", mach: "doiSong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Ăn", doc: "", mong: "Naox", mach: "doiSong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Đủ ăn", doc: "", mong: "Txâuk naox", mach: "doiSong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Rửa mặt", doc: "", mong: "Nzuôr muôs", mach: "doiSong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Tắm", doc: "", mong: "Nzuôr chêr", mach: "doiSong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Thu hoạch mùa màng", doc: "", mong: "Sâu kôngz", mach: "doiSong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Cày ruộng", doc: "", mong: "Leix lax", mach: "doiSong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Đi nương", doc: "", mong: "Pêl têz", mach: "doiSong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Chèo thuyền", doc: "", mong: "Gruôv gaox", mach: "doiSong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Vận tải", doc: "", mong: "Gruôv tav", mach: "doiSong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Đặt", doc: "", mong: "Txơz", mach: "doiSong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Ghét", doc: "", mong: "Nzuz", mach: "doiSong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Chăm chỉ", doc: "", mong: "Gruôs", mach: "doiSong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  /* Nhóm Con vật (conVat) — bổ sung từ tài liệu bồi dưỡng Tiếng Hmông, Trường CĐSP Lào Cai */
  { viet: "Lợn", doc: "", mong: "Buô", mach: "conVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Gà", doc: "", mong: "Keiz", mach: "conVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Vịt", doc: "", mong: "Uk", mach: "conVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Bò", doc: "", mong: "Nhux", mach: "conVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Ngựa", doc: "", mong: "Nênh", mach: "conVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Hoẵng", doc: "", mong: "Câur", mach: "conVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Gấu", doc: "", mong: "Đeik", mach: "conVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Ngan", doc: "", mong: "Zangx zuôv", mach: "conVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Tê giác", doc: "", mong: "Shiz nhux", mach: "conVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Công", doc: "", mong: "Hao huôv", mach: "conVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Khướu", doc: "", mong: "Laov cuz", mach: "conVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Vẹt", doc: "", mong: "Zinhz cuz", mach: "conVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Cá", doc: "", mong: "Njêl", mach: "conVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Lươn", doc: "", mong: "Njêl năngz", mach: "conVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Nhím", doc: "", mong: "Tsâus", mach: "conVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Cu gáy", doc: "", mong: "Gruôz", mach: "conVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Bồ câu", doc: "", mong: "Gruôz nhês", mach: "conVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  /* Nhóm Thiên nhiên, màu sắc & tính từ (thienNhien) — bổ sung từ tài liệu bồi dưỡng Tiếng Hmông, Trường CĐSP Lào Cai */
  { viet: "Mùa xuân", doc: "", mong: "Cheix ntux", mach: "thienNhien", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Hoa đào", doc: "", mong: "Păngx txir", mach: "thienNhien", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Rừng", doc: "", mong: "Jôngr", mach: "thienNhien", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Xanh", doc: "", mong: "Njuôz", mach: "thienNhien", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Xanh biếc", doc: "", mong: "Njuôz xaz", mach: "thienNhien", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Đỏ", doc: "", mong: "Laz", mach: "thienNhien", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Đỏ rực", doc: "", mong: "Laz vaos", mach: "thienNhien", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Trắng", doc: "", mong: "Đơz", mach: "thienNhien", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Đen", doc: "", mong: "Đuz", mach: "thienNhien", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Vàng", doc: "", mong: "Đăngx", mach: "thienNhien", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Nóng", doc: "", mong: "Cuz", mach: "thienNhien", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Tốt", doc: "", mong: "Jông", mach: "thienNhien", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Gần", doc: "", mong: "Jê", mach: "thienNhien", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Nhẹ", doc: "", mong: "Siz", mach: "thienNhien", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Sắc", doc: "", mong: "Njê", mach: "thienNhien", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Gầy", doc: "", mong: "Nzâus", mach: "thienNhien", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "No", doc: "", mong: "Tsâu", mach: "thienNhien", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Già", doc: "", mong: "Lâul", mach: "thienNhien", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Giỏi", doc: "", mong: "Hênhr", mach: "thienNhien", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Giỏi hơn", doc: "", mong: "Hênhr đuô", mach: "thienNhien", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Ngại đi lắm", doc: "", mong: "Langx tês môngl hênhr", mach: "thienNhien", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  /* Nhóm Ẩm thực & đồ vật (amThucDoVat) — bổ sung từ tài liệu bồi dưỡng Tiếng Hmông, Trường CĐSP Lào Cai */
  { viet: "Thịt", doc: "", mong: "Greix", mach: "amThucDoVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Thịt lợn", doc: "", mong: "Greix buô", mach: "amThucDoVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Mật ong", doc: "", mong: "Jiz mur", mach: "amThucDoVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Mật gấu", doc: "", mong: "Tsiz đeik", mach: "amThucDoVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Muối", doc: "", mong: "Njêr", mach: "amThucDoVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Quả đào", doc: "", mong: "Txir duôx", mach: "amThucDoVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Quả mận", doc: "", mong: "Txir khơz", mach: "amThucDoVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Chuối", doc: "", mong: "Tsơuz", mach: "amThucDoVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Đu đủ", doc: "", mong: "Tâuz ntông", mach: "amThucDoVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Su su", doc: "", mong: "Tâuz zangx", mach: "amThucDoVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Thóc tẻ", doc: "", mong: "Blêx txuô", mach: "amThucDoVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Cái quạt", doc: "", mong: "Nzuôv", mach: "amThucDoVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Quạt điện", doc: "", mong: "Nzuôx tênhv", mach: "amThucDoVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Cái lược", doc: "", mong: "Juôs", mach: "amThucDoVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Cối xay", doc: "", mong: "Jêz juv", mach: "amThucDoVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Đuốc, đóm", doc: "", mong: "Tsâu", mach: "amThucDoVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Chiếc cặp sách", doc: "", mong: "Luz hnăngz ntơưr", mach: "amThucDoVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Đầu", doc: "", mong: "Tâuz hâu", mach: "amThucDoVat", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  /* Nhóm Nhà, thôn bản, thời gian & học đường (nhaHocDuong) — bổ sung từ tài liệu bồi dưỡng Tiếng Hmông, Trường CĐSP Lào Cai */
  { viet: "Nhà ngói", doc: "", mong: "Tsêr vuôl", mach: "nhaHocDuong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Thôn, bản", doc: "", mong: "Luz jaol", mach: "nhaHocDuong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Bản làng, thôn bản", doc: "", mong: "Jêx jaol", mach: "nhaHocDuong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Giữa làng", doc: "", mong: "Plơưr jaol", mach: "nhaHocDuong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Ở tận", doc: "", mong: "Nhaoz fuô", mach: "nhaHocDuong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Năm", doc: "", mong: "Shông", mach: "nhaHocDuong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Năm nay", doc: "", mong: "Shông nar (Nor)", mach: "nhaHocDuong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Năm ngoái", doc: "", mong: "Tsêz nor", mach: "nhaHocDuong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Tối nay", doc: "", mong: "Hmao nar (Nor)", mach: "nhaHocDuong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Ngày trước (ngày xưa)", doc: "", mong: "Thâuk nzur", mach: "nhaHocDuong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Hai ba ngày trước", doc: "", mong: "Aoz pêz hnunz ntêx", mach: "nhaHocDuong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Học", doc: "", mong: "Cơưv", mach: "nhaHocDuong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Học hành", doc: "", mong: "Shuv cơưv", mach: "nhaHocDuong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Dạy", doc: "", mong: "Kra", mach: "nhaHocDuong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Dạy học", doc: "", mong: "Kra ntơưr", mach: "nhaHocDuong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Trường học", doc: "", mong: "Shux thangx", mach: "nhaHocDuong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" },
  { viet: "Một lớp (cùng lớp)", doc: "", mong: "Tuôz shux", mach: "nhaHocDuong", nguon: "Tài liệu bồi dưỡng Tiếng Hmông — Trường CĐSP Lào Cai" }
];

/* Từ vựng tiếng Thái thường ngày cho Góc đa ngữ — bảng 2 cột do thầy gửi
   (2 ảnh chụp bảng từ, 23/11/2026): thai = từ vựng tiếng Thái,
   viet = nghĩa tiếng Việt. Đã đối chiếu với 21 thuật ngữ songNgu của
   Người Thái ở trên: cả 22 từ đều CHƯA có trong app nên thêm mới cả 22,
   không trùng từ nào ("Kin khẩu" — ăn cơm khác với thuật ngữ "Khẩu" —
   gạo/cơm đã có). Viết hoa chữ cái đầu mỗi ô như bảng tiếng Mông. */
const TU_VUNG_THAI = [
  { thai: "Kin khẩu", viet: "Ăn cơm", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 23/11/2026)" },
  { thai: "Pày ỉn", viet: "Đi chơi", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 23/11/2026)" },
  { thai: "Pì noong ơi", viet: "Mọi người ơi", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 23/11/2026)" },
  { thai: "Pò", viet: "Bố", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 23/11/2026)" },
  { thai: "Iêm", viet: "Mẹ", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 23/11/2026)" },
  { thai: "Iêm pả", viet: "Bà", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 23/11/2026)" },
  { thai: "Iêm pò", viet: "Ông", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 23/11/2026)" },
  { thai: "Kìn nặp", viet: "Uống nước", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 23/11/2026)" },
  { thai: "Kìn lẩu", viet: "Uống rượu", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 23/11/2026)" },
  { thai: "O pày", viet: "Đi ra", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 23/11/2026)" },
  { thai: "Nọng", viet: "Em", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 23/11/2026)" },
  { thai: "Non", viet: "Ngủ", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 23/11/2026)" },
  { thai: "Ngam", viet: "Đẹp / xinh", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 23/11/2026)" },
  { thai: "Khợp chay", viet: "Cảm ơn", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 23/11/2026)" },
  { thai: "Tô ma", viet: "Con chó", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 23/11/2026)" },
  { thai: "Meo", viet: "Con mèo", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 23/11/2026)" },
  { thai: "Pết", viet: "Con vịt", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 23/11/2026)" },
  { thai: "Cáy", viet: "Con gà", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 23/11/2026)" },
  { thai: "Linh", viet: "Con khỉ", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 23/11/2026)" },
  { thai: "Khoai", viet: "Con trâu", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 23/11/2026)" },
  { thai: "Ngô", viet: "Bò", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 23/11/2026)" },
  { thai: "Mạ", viet: "Ngựa", nguon: "Tài liệu giáo viên Lào Cai (ảnh thầy gửi 23/11/2026)" }
];

/* Từ vựng tiếng Dao cho Góc đa ngữ — 14 mục, CHỈ nguồn tỉnh Lào Cai
   (người Dao Đỏ Tả Phìn – Sa Pa, Bát Xát, nghệ nhân và tư liệu của tỉnh).
   viet = chữ tiếng Việt, doc = phiên âm theo nguồn Lào Cai,
   nom = chữ Nôm Dao (mục nào nguồn không ghi thì để rỗng, app hiện “—”),
   mach = nhóm chủ đề. Phần từ giao tiếp hằng ngày đang bổ sung từ bộ
   tài liệu chữ Nôm Dao Yên Bái (3.500 từ) — không lấy nguồn ngoài tỉnh. */
const TU_VUNG_DAO = [
  /* Nhóm Giao tiếp (giaoTiep) */
  { viet: "Xin chào!", doc: "Pường tọi", nom: "", mach: "giaoTiep", nguon: "Người Dao Đỏ Tả Phìn, Sa Pa" },
  /* Nhóm Trang phục (trangPhuc) */
  { viet: "Bộ trang phục truyền thống (khăn, mũ, áo, quần, thắt lưng, xà cạp, giày dép)", doc: "luy hâu", nom: "", mach: "trangPhuc", nguon: "Người Dao Đỏ Tả Phìn, Sa Pa" },
  /* Nhóm Lễ hội & tín ngưỡng (leHoi) */
  { viet: "Điệu nhảy trong lễ Tết nhảy (rèn luyện thân thể và võ nghệ)", doc: "Nhi-ang chằm Đao", nom: "", mach: "leHoi", nguon: "Người Dao Tả Phìn, Sa Pa (VOV Giao thông)" },
  { viet: "Lễ hội đầu xuân của người Dao (15 tháng Giêng hằng năm)", doc: "Pút Tồng", nom: "", mach: "leHoi", nguon: "Cổng TTĐT xã Bát Xát — nghệ nhân Chảo Sành Kiêm, Van Hồ, Bát Xát" },
  { viet: "Lễ cúng rừng", doc: "Khoi kìm", nom: "", mach: "leHoi", nguon: "Phòng Văn hóa – Thông tin thị xã Sa Pa (di sản Tả Phìn)" },
  { viet: "Các mức lễ cấp sắc: 3 đèn, 7 đèn, 12 đèn", doc: "cấp sắc 3 đèn, 7 đèn, 12 đèn", nom: "", mach: "leHoi", nguon: "Cổng TTĐT xã Bát Xát — nghệ nhân Chảo Sành Kiêm, Van Hồ, Bát Xát" },
  /* Nhóm Văn hóa & sách cổ (vanHoa) */
  { viet: "Người học rộng, biết nhiều (bậc trí giả)", doc: "tau coỏng", nom: "", mach: "vanHoa", nguon: "Người Dao thôn Tả Chải, Tả Phìn, Sa Pa" },
  { viet: "Sách cổ cẩm nang của người Dao Đỏ (xem ngày tốt xấu, đạo đức, sản xuất)", doc: "Thung sâu (Thông sâu)", nom: "", mach: "vanHoa", nguon: "Nghệ nhân Nhân dân Tẩn Vần Siệu, Tả Phìn, Sa Pa" },
  { viet: "Văn bản cổ ghi nguồn gốc, lịch sử người Dao (viết trên vải bằng chữ Nôm Dao)", doc: "Quá Sơn bảng văn", nom: "", mach: "vanHoa", nguon: "Đề án sưu tầm sách cổ người Dao — Sở VH-TT-TT Lào Cai" },
  { viet: "Thủy tổ huyền thoại của người Dao", doc: "Bàn Hồ", nom: "", mach: "vanHoa", nguon: "Đề án sưu tầm sách cổ người Dao — Sở VH-TT-TT Lào Cai" },
  { viet: "Bài văn cúng (tên sách văn cúng)", doc: "Bec Bản Hu", nom: "白文科", mach: "vanHoa", nguon: "Sách Dao Tuyển của Hoàng Quốc Vinh, Lào Cai" },
  { viet: "Sách văn cúng (tên sách)", doc: "Thêu Bu Dou Bạm Hu", nom: "小部道範科", mach: "vanHoa", nguon: "Sách Dao Tuyển của Hoàng Quốc Vinh, Lào Cai" },
  { viet: "Tên đệm của con gái Dao Đỏ theo thứ tự sinh (con đầu: Tả; tiếp: Lở, San, Sử, Mán)", doc: "Tả, Lở, San, Sử, Mán", nom: "", mach: "vanHoa", nguon: "Phong tục người Dao Đỏ bản Tả Phìn, Sa Pa" },
  { viet: "Hệ chữ viết riêng của người Dao Đỏ (dùng trong nghi lễ, ghi gia phả)", doc: "chữ Nôm hán (chữ Nôm Dao)", nom: "", mach: "vanHoa", nguon: "Dư địa chí xã Lâm Thượng — Cổng TTĐT tỉnh Lào Cai" }
];

/* Nhãn nhóm chủ đề riêng của bảng tiếng Mông (7 nhóm bổ sung) và tiếng Dao:
   các nhóm trùng 6 mạch chung dùng nhãn NHAN_MACH như cũ. */
const NHAN_MACH_MONG_BO_SUNG = {
  nguoi: "Người & gia đình",
  giaoTiep: "Đại từ & giao tiếp",
  doiSong: "Động từ & đời sống",
  conVat: "Con vật",
  thienNhien: "Thiên nhiên, màu sắc & tính từ",
  amThucDoVat: "Ẩm thực & đồ vật",
  nhaHocDuong: "Nhà, thôn bản, thời gian & học đường"
};
const NHAN_MACH_DAO = {
  giaoTiep: "Giao tiếp",
  trangPhuc: "Trang phục",
  leHoi: "Lễ hội & tín ngưỡng",
  vanHoa: "Văn hóa & sách cổ"
};

/* Khối ghi nguồn hiển thị ở đầu mỗi chế độ ngôn ngữ trong Góc đa ngữ.
   Mọi từ vựng đa ngữ CHỈ lấy từ nguồn của tỉnh Lào Cai. */
const NGUON_DA_NGU = {
  mong: "Nguồn: Tài liệu giáo viên Lào Cai (26 từ đầu) và “Tài liệu bồi dưỡng Tiếng Hmông cho giáo viên Tiểu học” — Trường Cao đẳng Sư phạm Lào Cai (Chữ Hmông Việt, âm chuẩn Mông Hoa vùng Sa Pa). Cột phiên âm của từ mới sẽ được bổ sung khi kiểm chứng với người Mông Lào Cai.",
  thai: "Nguồn: Tài liệu giáo viên Lào Cai (từ vựng thường ngày); Cổng TTĐT tỉnh Lào Cai (laocai.gov.vn — Lễ Xên Đông xã Hạnh Sơn, Nậm pịa Thái Mường Lò, Nghệ thuật Xòe Thái); Báo Lào Cai; nghệ nhân Điêu Thị Xiêng (Nghĩa An, Nghĩa Lộ); NNƯT Lò Văn Biến (Cang Nà, Nghĩa Lộ). Từ sinh hoạt hằng ngày sẽ bổ sung tiếp từ giáo trình chữ Thái cổ Mường Lò.",
  dao: "Nguồn: Người Dao Đỏ Tả Phìn (Sa Pa) và Bát Xát; Nghệ nhân Nhân dân Tẩn Vần Siệu (Tả Phìn, Sa Pa); Cổng TTĐT xã Bát Xát; Đề án sưu tầm sách cổ người Dao của Sở VH-TT-TT Lào Cai; Dư địa chí Lâm Thượng (laocai.gov.vn). Phần từ giao tiếp hằng ngày đang bổ sung từ bộ tài liệu chữ Nôm Dao Yên Bái (3.500 từ) và kiểm chứng với nghệ nhân Lào Cai."
};

/* Bản dịch tiếng Thái (Thái Đen/Trắng Mường Lò) ĐÃ XÁC MINH NGUỒN cho nhãn giao diện.
   Chỉ 4 nhãn dưới đây có nguồn đáng tin — các nhãn còn lại KHÔNG có trong bảng này
   và app giữ nguyên tiếng Việt ở chế độ THÁI, tuyệt đối không tự dịch thêm.
   - sosanh "So sánh" = "khánh" — Tạp chí Ngôn ngữ & Đời sống: "khánh = đọ với/so với"
   - nhaO "Nhà ở" = "hươn" — Wikipedia "Chữ Thái Đen": "ho hươn = ngôi nhà"
   - leHoi "Lễ hội & phong tục" = "xên" — laocai.gov.vn: "Tiếng Thái 'Xên' là cúng"
   - danCa "Dân ca & nhạc cụ" = "khắp – then – pí" — laocai.gov.vn */
const NHAN_THAI_DA_XAC_MINH = {
  sosanh: "khánh",
  nhaO: "hươn",
  leHoi: "xên",
  danCa: "khắp – then – pí"
};

/* =====================================================================
   ÂM THANH THẬT — file đặt trong thư mục assets/audio/ với tên cố định.
   Đường dẫn trong trường file ghi ĐẦY ĐỦ từ gốc app ("assets/audio/…")
   như mọi ảnh trong app, để mọi đường tải (trang web, bộ nhớ offline,
   bản xuất một file) đều tìm thấy file nhạc theo đúng một địa chỉ —
   trước đây chỉ ghi tên file trần rồi ghép tiền tố trong mã phát nhạc.
   ===================================================================== */
const AM_THANH = {
  "hmong": [
    { file: "assets/audio/khen-hmong.mp3", ten: "Tiếng khèn H'Mông" }
  ],
  "thai": [
    { file: "assets/audio/pi-thai.mp3", ten: "Tiếng pí Thái" },
    { file: "assets/audio/nhac-xoe.mp3", ten: "Nhạc vòng xòe" },
    /* 5 bản Khắp Thái — điệu hát truyền thống của người Thái.
       Nguồn: Nghệ nhân ưu tú Điêu Thị Xiêng đã kiểm chứng. */
    { file: "assets/audio/nhinh-3-gioi.mp3", ten: "Nhinh 3 giới — Lò Thị Sơn", khap: true },
    { file: "assets/audio/nhuong-song-chua-huon.mp3", ten: "Nhượng song chúa hườn — Đông Văn On", khap: true },
    { file: "assets/audio/pu-lai-co-mon.mp3", ten: "Pu lai co mon lieng mon", khap: true },
    { file: "assets/audio/pu-phua-ly-mua-nao.mp3", ten: "Pu phua ly mua nao — Lò Thị Pan", khap: true },
    { file: "assets/audio/phua-chang-bieu.mp3", ten: "Phua chang bieu — Lò Văn Biên", khap: true }
  ],
  "tay": [
    { file: "assets/audio/hat-then.mp3", ten: "Hát Then (Tày)" }
  ]
};

/* =====================================================================
   VIDEO THẬT — file đặt trong thư mục assets/video/, đã chỉnh to tiếng
   theo chuẩn -16 LUFS và chuyển sang H.264 để chạy được trên TV và
   trình duyệt. Gắn theo dân tộc + mạch kiến thức:
   - hmong / danCa: 6 video khèn – sáo Mông (bấm xem từng video).
   - hmong / leHoi: video lễ cúng cây chè tổ của người Mông Suối Giàng.
   Các file này được precache trong service worker để xem được offline.
   ===================================================================== */
const VIDEO_HO_SO = {
  "hmong": {
    "danCa": {
      tieuDe: "VIDEO KHÈN – SÁO MÔNG",
      muc: "Khèn – sáo Mông",
      items: [
        { file: "khen-sao-mong-1.mp4", ten: "Khèn – sáo Mông 1", thoiLuong: "0:13" },
        { file: "khen-sao-mong-2.mp4", ten: "Khèn – sáo Mông 2", thoiLuong: "0:20" },
        { file: "khen-sao-mong-3.mp4", ten: "Khèn – sáo Mông 3", thoiLuong: "0:21" },
        { file: "khen-sao-mong-4.mp4", ten: "Khèn – sáo Mông 4", thoiLuong: "0:28" },
        { file: "khen-sao-mong-5.mp4", ten: "Khèn – sáo Mông 5 (quay ngang)", thoiLuong: "1:08" },
        { file: "khen-sao-mong-6.mp4", ten: "Khèn – sáo Mông 6", thoiLuong: "2:59" }
      ]
    },
    "leHoi": {
      tieuDe: "VIDEO LỄ HỘI",
      muc: "Lễ hội",
      items: [
        { file: "le-cung-cay-che-to.mp4", ten: "Lễ cúng cây chè tổ — người Mông Suối Giàng", thoiLuong: "0:35" }
      ]
    }
  }
};

/* =====================================================================
   "MỘT NGÀY CÙNG DÂN TỘC" — chế độ trải nghiệm nhập vai (KHÔNG trắc nghiệm:
   không câu hỏi đúng/sai, không chấm điểm). Mỗi nhân vật có 4 cảnh chính
   (Sáng – Trưa – Chiều – Tối). Mỗi cảnh gồm:
   - noiDung: 2–3 câu ngắn; biet: dòng "Bạn có biết?" lấy từ hồ sơ dân tộc.
   - diemCham: các điểm chạm khám phá trong tranh cảnh (x, y theo % khung
     tranh; glyph = tên hình minh họa; tt = bong bóng thông tin văn hóa).
   - nhanh (tùy chọn): lựa chọn phân nhánh — mọi lựa chọn đều đúng, mỗi lựa
     chọn dẫn sang một cảnh tiếp theo khác nhau (canh lồng bên trong).
   - thaoTac (tùy chọn): mini thao tác chạm — "gia" (bấm theo nhịp, đủ
     mucTieu nhịp), "xoe" (bấm bước vào vòng), "khen" (bấm giữ hơi, thanh
     hơi đầy mucTieu = 100).
   ket: câu kết cuối ngày; phần tóm tắt hành trình được app tự dựng từ
   các lựa chọn người chơi đã đi qua.
   ===================================================================== */
const DU_LIEU_MOT_NGAY = [
  {
    id: "thai",
    nhanVat: "người Thái ở Mường Lò",
    ten: "Một ngày làm người Thái",
    moTa: "Chạm vào các điểm sáng trong tranh để khám phá guồng nước, khung cửi, cây pí; tự chọn lối đi riêng, thử giã cốm theo nhịp và tối vào vòng xòe.",
    mau: "#1f6f4a",
    ket: "Một ngày ở Mường Lò khép lại bằng vòng tay nắm chặt trong điệu xòe — đoàn kết và mến khách là điều bạn mang về.",
    canh: [
      {
        buoi: "Sáng", tieuDe: "Ra đồng Mường Lò, xem guồng nước",
        noiDung: "Trời vừa sáng, bạn bước ra cánh đồng Mường Lò mênh mông. Bên suối Nậm Thia, những guồng nước gỗ quay chậm rãi, múc nước tưới cho ruộng lúa xanh.",
        biet: "Mường Lò là một trong bốn cánh đồng lớn nhất Tây Bắc, nổi tiếng “gạo trắng, nước trong”. Trong tiếng Thái, “Nậm” nghĩa là nước, suối.",
        diemCham: [
          { x: 24, y: 40, glyph: "guong", ten: "Guồng nước", tt: "Guồng nước làm bằng gỗ và tre, quay nhờ sức nước suối. Ngày xưa chưa có máy bơm, guồng nước là người bạn thân thiết của nhà nông Mường Lò." },
          { x: 52, y: 66, glyph: "suoi", ten: "Suối Nậm Thia", tt: "Dòng suối hiền hòa chảy qua thung lũng Mường Lò. “Nậm” trong tiếng Thái nghĩa là nước — tên suối cũng là tên gọi gắn với đời sống nhà nông nơi đây." },
          { x: 78, y: 36, glyph: "lua", ten: "Lúa Mường Lò", tt: "Cánh đồng trải dài tận chân núi, cho hạt gạo trắng thơm nổi tiếng khắp Tây Bắc — niềm tự hào “gạo trắng, nước trong” của đất Mường Lò." }
        ],
        nhanh: {
          cauHoi: "Buổi sáng nay, bạn muốn bắt đầu theo cách nào? (Cách nào cũng là một trải nghiệm đẹp.)",
          luaChon: [
            { text: "Ra suối phụ mọi người khơi rãnh nước cho guồng quay đều", canh: {
              buoi: "Sáng", tieuDe: "Bên guồng nước Nậm Thia",
              noiDung: "Bạn xắn quần lội xuống suối mát, cùng mọi người khơi lại rãnh dẫn nước. Guồng quay đều trở lại, nước chảy róc rách vào ruộng trong tiếng cười nói buổi sớm.",
              biet: "Khơi rãnh, giữ guồng là việc chung của cả bản mỗi đầu vụ — nước về đều thì cả cánh đồng cùng được nhờ.",
              diemCham: [
                { x: 30, y: 44, glyph: "guong", ten: "Rãnh dẫn nước", tt: "Rãnh đất nhỏ dẫn nước từ suối vào chân guồng và ra ruộng. Rãnh tắc là guồng chậm, ruộng khát — nên ai đi qua cũng tiện tay khơi lại." },
                { x: 70, y: 40, glyph: "nha", ten: "Nhà sàn ven suối", tt: "Nhà sàn gỗ của người Thái soi bóng bên suối — ở trên sàn cao, mát về hè, tránh ẩm thấp về mùa mưa." }
              ] } },
            { text: "Đi dọc bờ ruộng, ngắm lúa lên xanh trong nắng sớm", canh: {
              buoi: "Sáng", tieuDe: "Trên bờ ruộng xanh",
              noiDung: "Bạn đi chầm chậm dọc bờ ruộng, ngắm lúa non xanh mướt trải tới chân núi. Xa xa, khói bếp nhà sàn bay lên trong nắng sớm yên bình.",
              biet: "Mùa lúa chín (tháng 9–10), cả thung lũng Mường Lò vàng rực — là mùa bản làng rộn ràng nhất trong năm.",
              diemCham: [
                { x: 30, y: 42, glyph: "lua", ten: "Lúa non", tt: "Lúa mới cấy còn thưa, mặt ruộng phẳng như gương soi bóng mây trời buổi sớm." },
                { x: 72, y: 38, glyph: "nha", ten: "Khói bếp nhà sàn", tt: "Khói bếp bay lên từ mái nhà sàn là dấu hiệu một ngày mới bắt đầu — trong bếp, nồi xôi nếp đang được đồ cho bữa sáng." }
              ] } }
          ]
        }
      },
      {
        buoi: "Trưa", tieuDe: "Ăn cốm Tú Lệ và xôi nếp Tan",
        noiDung: "Nắng trưa, bạn về bản ăn bữa cơm với cốm Tú Lệ xanh dẻo và xôi nếp Tan thơm. Hạt cốm mềm, ngọt nhẹ mùi lúa non.",
        biet: "Cốm Tú Lệ làm từ nếp non: rang trên chảo gang lửa nhỏ, đảo liên tục rồi giã bằng cối — nhờ vậy cốm giữ màu xanh, dẻo thơm, không cháy.",
        diemCham: [
          { x: 22, y: 42, glyph: "chao", ten: "Chảo gang rang cốm", tt: "Nếp non rang trên chảo gang lửa nhỏ, đảo đều tay liên tục. Rang khéo thì cốm xanh đều, thơm mà không cháy." },
          { x: 52, y: 62, glyph: "coi", ten: "Cối giã cốm", tt: "Cốm rang xong được giã bằng cối để hạt dẹt, dẻo và bong lớp vỏ mỏng — lát nữa bạn sẽ tự tay thử giã!" },
          { x: 79, y: 40, glyph: "xoi", ten: "Xôi nếp Tan", tt: "Xôi nếp Tan Tú Lệ dẻo thơm trứ danh. Ăn cốm kèm xôi nóng là bữa trưa đậm vị thung lũng Tú Lệ." }
        ],
        thaoTac: { loai: "gia", tieuDe: "Thử giã cốm theo nhịp", huongDan: "Bấm vào cối theo nhịp vòng sáng để giã cốm. Giã đủ 8 nhịp là mẻ cốm dẻo thơm hoàn thành!", mucTieu: 8, xong: "Mẻ cốm xanh dẻo đã xong! Bạn gói một nắm mang theo cho buổi chiều." }
      },
      {
        buoi: "Chiều", tieuDe: "Nghe tiếng pí, xem dệt thổ cẩm",
        noiDung: "Chiều xuống, tiếng pí tre vang lên từ đầu bản. Trong nhà sàn, các mẹ, các chị ngồi bên khung cửi dệt thổ cẩm xanh lục.",
        biet: "Người Thái có 6 loại pí chế tác từ tre, nứa. Dệt thổ cẩm trong tiếng Thái là “Tằm phả” — “tằm” là dệt, “phả” là vải.",
        diemCham: [
          { x: 22, y: 40, glyph: "pi", ten: "Cây pí tre", tt: "Pí làm từ tre, nứa — người Thái có tới 6 loại pí. Tiếng pí khi trầm khi bổng, như lời trò chuyện của núi rừng." },
          { x: 52, y: 60, glyph: "cui", ten: "Khung cửi", tt: "Khung cửi gỗ trong nhà sàn. Từng sợi chỉ qua tay người dệt thành hoa văn thổ cẩm tinh xảo." },
          { x: 79, y: 38, glyph: "tho", ten: "Thổ cẩm xanh lục", tt: "Thổ cẩm dệt xong sẽ thành thắt lưng, khăn piêu cho ngày hội. Màu xanh lục là sắc màu quen thuộc trong thổ cẩm Thái ở Mường Lò." }
        ],
        nhanh: {
          cauHoi: "Buổi chiều, bạn muốn ở đâu lâu hơn?",
          luaChon: [
            { text: "Ngồi nghe các anh thổi pí dưới chân nhà sàn", canh: {
              buoi: "Chiều", tieuDe: "Dưới chân nhà sàn",
              noiDung: "Bạn ngồi trên bậc thang nhà sàn, nghe tiếng pí vang khắp bản. Gió chiều mát rượi, tiếng tre như kể chuyện núi rừng cho người nghe.",
              biet: "Tiếng pí thường vang lên trong những buổi chiều thảnh thơi và trong lễ hội — là âm thanh gắn với đời sống tinh thần của người Thái.",
              diemCham: [
                { x: 32, y: 42, glyph: "pi", ten: "Tiếng pí chiều", tt: "Người thổi pí ngồi khoanh chân, ngón tay lướt trên thân tre — âm thanh trong trẻo bay xa khắp bản." },
                { x: 70, y: 40, glyph: "nha", ten: "Bậc thang nhà sàn", tt: "Cầu thang nhà sàn Thái thường có số bậc lẻ. Khách quý lên nhà được đón tiếp ngay trên sàn lớn mát rượi." }
              ] } },
            { text: "Ngồi cạnh khung cửi xem các chị dệt thổ cẩm", canh: {
              buoi: "Chiều", tieuDe: "Bên khung cửi",
              noiDung: "Bạn ngồi cạnh khung cửi, xem đôi tay các chị thoăn thoắt đưa thoi. Hoa văn hiện dần trên tấm vải như có phép màu chậm rãi.",
              biet: "Con gái Thái từ nhỏ đã được mẹ dạy dệt — tấm thổ cẩm tự tay dệt là niềm tự hào khi về nhà chồng xưa kia.",
              diemCham: [
                { x: 32, y: 44, glyph: "cui", ten: "Con thoi", tt: "Con thoi mang sợi ngang qua lại giữa hai lớp sợi dọc — mỗi lần thoi qua là tấm vải dài thêm một chút." },
                { x: 70, y: 40, glyph: "tho", ten: "Hoa văn thổ cẩm", tt: "Hoa văn hình thoi, hoa lá cách điệu được dệt hoàn toàn bằng trí nhớ và đôi tay — không cần bản vẽ." }
              ] } }
          ]
        }
      },
      {
        buoi: "Tối", tieuDe: "Vào vòng xòe quanh đống lửa",
        noiDung: "Tối đến, sân bản rộn ràng tiếng trống. Bạn khoác khăn đỏ dài, nắm tay mọi người bước vào vòng xòe quanh đống lửa.",
        biet: "Xòe Thái có 6 điệu xòe cổ và đã được UNESCO ghi danh Di sản văn hóa phi vật thể đại diện của nhân loại. Khi múa xòe, cô gái Thái đeo thêm khăn đỏ dài quàng qua cổ.",
        diemCham: [
          { x: 24, y: 44, glyph: "bep", ten: "Đống lửa giữa sân", tt: "Đống lửa là tâm của vòng xòe đêm hội — mọi người nắm tay nhau quay quanh lửa, càng khuya vòng càng đông vui." },
          { x: 52, y: 62, glyph: "khan", ten: "Khăn đỏ xòe", tt: "Khi múa xòe, cô gái Thái quàng thêm chiếc khăn đỏ dài qua cổ — khăn tung bay theo nhịp bước rất đẹp." },
          { x: 78, y: 40, glyph: "trong", ten: "Trống xòe", tt: "Tiếng trống giữ nhịp cho cả vòng xòe: chậm rãi ở điệu nắm tay, rộn ràng khi vòng xòe vào cao trào." }
        ],
        thaoTac: { loai: "xoe", tieuDe: "Nhập vào vòng xòe", huongDan: "Bấm nút để bước từng bước theo vòng xòe. Đủ 6 bước là bạn đã hòa vào vòng tay của cả bản!", mucTieu: 6, xong: "Bạn đã ở giữa vòng xòe — vòng tay nối vòng tay, ấm áp như người nhà." }
      }
    ]
  },
  {
    id: "hmong",
    nhanVat: "người H'Mông trên núi cao",
    ten: "Một ngày làm người H'Mông",
    moTa: "Chạm vào các điểm sáng để khám phá ruộng bậc thang, chợ phiên Bắc Hà, nghệ thuật vẽ sáp ong; tự chọn lối đi và thử thổi khèn giữ hơi.",
    mau: "#c0272d",
    ket: "Một ngày trên núi cao khép lại — bạn hiểu vì sao người H'Mông yêu núi, yêu nương và giữ tiếng khèn như giữ hồn của bản làng.",
    canh: [
      {
        buoi: "Sáng", tieuDe: "Lên nương ngắm ruộng bậc thang",
        noiDung: "Sương còn phủ kín thung lũng, bạn đã đeo gùi lên nương. Ruộng bậc thang Mù Cang Chải uốn lượn quanh sườn núi như những vòng sóng xanh vàng.",
        biet: "Ruộng bậc thang Mù Cang Chải là Di tích quốc gia đặc biệt — ruộng bậc thang duy nhất của Việt Nam đạt danh hiệu này (Quyết định 1954/QĐ-TTg, 2019). Mùa lúa chín đẹp nhất vào tháng 9–10.",
        diemCham: [
          { x: 24, y: 40, glyph: "ruong", ten: "Ruộng bậc thang", tt: "Từng vòng ruộng ôm lấy sườn núi — là công sức của bao thế hệ người H'Mông khai phá đất dốc thành ruộng lúa." },
          { x: 52, y: 62, glyph: "gui", ten: "Chiếc gùi", tt: "Gùi đeo sau lưng là vật bất ly thân khi lên nương: đựng dao, cơm nắm và cả thành quả thu về cuối ngày." },
          { x: 78, y: 34, glyph: "may", ten: "Sương thung lũng", tt: "Sáng sớm, sương phủ trắng thung lũng như biển mây. Người vùng cao quen đi nương từ khi sương chưa tan." }
        ],
        nhanh: {
          cauHoi: "Buổi sáng trên nương, bạn muốn làm gì?",
          luaChon: [
            { text: "Xắn tay phụ mọi người làm nương", canh: {
              buoi: "Sáng", tieuDe: "Trên nương cao",
              noiDung: "Đôi tay bạn thoăn thoắt theo mọi người trên sườn dốc. Mồ hôi rơi xuống đất nương — và bạn hiểu vì sao từng thửa ruộng bậc thang đều quý như vàng.",
              biet: "Để có một thửa ruộng bậc thang, người H'Mông phải san đất, đắp bờ, dẫn nước qua nhiều mùa — ruộng là gia sản truyền đời.",
              diemCham: [
                { x: 32, y: 44, glyph: "ruong", ten: "Bờ ruộng", tt: "Bờ ruộng được đắp chắc để giữ nước. Đầu vụ, cả nhà cùng ra ruộng sửa bờ, vét mương." },
                { x: 70, y: 40, glyph: "suoi", ten: "Mương dẫn nước", tt: "Nước được dẫn từ khe núi cao xuống từng thửa ruộng theo mương tre, mương đất — chảy đến đâu, lúa xanh đến đó." }
              ] } },
            { text: "Đứng trên cao ngắm cả thung lũng lúa", canh: {
              buoi: "Sáng", tieuDe: "Nhìn xuống thung lũng",
              noiDung: "Bạn đứng trên mỏm cao, phóng tầm mắt ôm trọn thung lũng. Từng vòng ruộng nối nhau xuống tận chân núi, đẹp đến lặng người.",
              biet: "Từ trên cao nhìn xuống mùa lúa chín, ruộng bậc thang Mù Cang Chải vàng óng như những bậc thang lên trời.",
              diemCham: [
                { x: 32, y: 42, glyph: "may", ten: "Biển mây", tt: "Mây luồn dưới chân núi mỗi sớm — đứng trên nương cao ngỡ như đứng trên mây." },
                { x: 70, y: 40, glyph: "ruong", ten: "Vòng ruộng", tt: "Nhìn từ xa, các thửa ruộng cong theo đường đồng mức của núi — vừa giữ đất, vừa giữ nước, vừa là một bức tranh." }
              ] } }
          ]
        }
      },
      {
        buoi: "Trưa", tieuDe: "Đi chợ phiên Bắc Hà, ăn thắng cố",
        noiDung: "Trưa Chủ nhật, bạn xuống chợ phiên Bắc Hà đông vui. Giữa chợ thơm mùi thắng cố nóng hổi, xung quanh rực rỡ váy áo H'Mông Hoa.",
        biet: "Chợ phiên Bắc Hà họp vào sáng Chủ nhật hằng tuần và nổi tiếng với món thắng cố. Trang phục H'Mông Hoa ở Bắc Hà đỏ rực rỡ, váy xòe xếp nếp dày, thêu hoa văn tinh xảo.",
        diemCham: [
          { x: 22, y: 42, glyph: "thangco", ten: "Nồi thắng cố", tt: "Thắng cố nấu trong chảo lớn ngay tại chợ, ăn nóng giữa tiếng cười nói rộn ràng — là hương vị đặc trưng của chợ phiên vùng cao." },
          { x: 52, y: 62, glyph: "vay", ten: "Váy H'Mông Hoa", tt: "Váy xòe xếp nếp dày, thêu hoa văn tinh xảo, đỏ rực rỡ. Mỗi bộ váy áo là một tác phẩm thêu tay nhiều tháng trời." },
          { x: 79, y: 38, glyph: "sap-hang", ten: "Sạp thổ cẩm chợ phiên", tt: "Chợ phiên không chỉ để mua bán — còn là nơi gặp gỡ, khoe váy áo mới và hẹn nhau những phiên chợ sau." }
        ],
        nhanh: {
          cauHoi: "Ở chợ phiên, bạn muốn ghé đâu trước?",
          luaChon: [
            { text: "Ngồi ăn một bát thắng cố nóng hổi", canh: {
              buoi: "Trưa", tieuDe: "Bên nồi thắng cố",
              noiDung: "Bạn ngồi xuống chiếc ghế nhỏ bên nồi thắng cố bốc khói, ăn chậm rãi giữa chợ đông. Bát thắng cố nóng làm ấm cả buổi trưa vùng cao se lạnh.",
              biet: "Ăn thắng cố ngay tại chợ, ngồi ghế thấp quanh nồi là trải nghiệm ẩm thực đậm chất chợ phiên Bắc Hà.",
              diemCham: [
                { x: 32, y: 44, glyph: "thangco", ten: "Chảo thắng cố lớn", tt: "Chảo thắng cố to đặt giữa khu ẩm thực của chợ — nồi nào cũng đông người ngồi quây quần." },
                { x: 70, y: 40, glyph: "bep", ten: "Bếp lửa của chợ", tt: "Bếp lửa cháy đều suốt phiên chợ để nồi thắng cố luôn nóng — đầu bếp chợ phiên tay không ngơi nghỉ." }
              ] } },
            { text: "Đi một vòng ngắm váy áo thổ cẩm rực rỡ", canh: {
              buoi: "Trưa", tieuDe: "Góc váy áo rực rỡ",
              noiDung: "Bạn dạo một vòng quanh chợ, ngắm những bộ váy áo H'Mông Hoa đỏ rực trong nắng. Chợ phiên hóa thành một lễ hội sắc màu thực thụ.",
              biet: "Đi chợ phiên, phụ nữ H'Mông Hoa mặc bộ trang phục đẹp nhất của mình — chợ cũng là nơi “trình diễn” thổ cẩm đẹp nhất của bản làng.",
              diemCham: [
                { x: 32, y: 42, glyph: "vay", ten: "Hàng váy xếp nếp", tt: "Váy được xếp nếp dày, xòe rộng khi xoay người — phải rất khéo tay mới thêu và xếp được đều như vậy." },
                { x: 70, y: 40, glyph: "sap-hang", ten: "Hàng bạc chợ phiên", tt: "Khuyên tai, vòng cổ bạc sáng lấp lánh trên sạp — bạc là trang sức quý trong bộ trang phục ngày chợ." }
              ] } }
          ]
        }
      },
      {
        buoi: "Chiều", tieuDe: "Xem vẽ sáp ong, nghe tiếng khèn",
        noiDung: "Chiều về bản, bạn xem các chị vẽ sáp ong lên vải lanh trước khi nhuộm chàm. Ngoài sân, tiếng khèn của các anh vang lên rộn ràng.",
        biet: "Nghệ thuật vẽ sáp ong và nghệ thuật khèn của người H'Mông đều được ghi danh Di sản văn hóa phi vật thể quốc gia năm 2023. Khèn gồm 6 ống trúc, bầu gỗ và lưỡi gà đồng — chỉ đàn ông múa khèn.",
        diemCham: [
          { x: 22, y: 42, glyph: "sap", ten: "Vẽ sáp ong", tt: "Sáp ong nóng chảy được vẽ thành hoa văn lên vải lanh. Nhuộm chàm xong, hoa văn hiện lên trắng xanh — khéo léo đến kỳ diệu." },
          { x: 52, y: 62, glyph: "cham", ten: "Chum nhuộm chàm", tt: "Vải vẽ sáp được nhúng nhuộm chàm nhiều lần cho xanh sâu, rồi đun nước nóng để tẩy sáp — hoa văn trắng hiện ra." },
          { x: 79, y: 38, glyph: "khen", ten: "Cây khèn", tt: "Khèn gồm 6 ống trúc gắn vào bầu gỗ, có lưỡi gà bằng đồng. Người thổi vừa thổi vừa múa xoay — lát nữa bạn sẽ thử giữ hơi thổi khèn!" }
        ],
        thaoTac: { loai: "khen", tieuDe: "Thử thổi khèn giữ hơi", huongDan: "Bấm liên tục vào cây khèn để giữ hơi — thanh hơi đầy lên là tiếng khèn vang tròn. Đừng để hơi tụt hết nhé!", mucTieu: 100, xong: "Tiếng khèn vang tròn giữa sân bản! Các anh gật gù khen bạn giữ hơi rất khéo." }
      },
      {
        buoi: "Tối", tieuDe: "Dự hội Gầu Tào đầu xuân",
        noiDung: "Tối đầu xuân, cả bản lên đồi cao dự hội Gầu Tào. Tiếng khèn, tiếng hát vang giữa trời sao, mọi người cùng cầu cho một năm khỏe mạnh.",
        biet: "Lễ hội Gầu Tào tổ chức từ mùng 1 đến 15 tháng Giêng âm lịch trên đồi cao, để cầu phúc (cầu con) hoặc cầu mệnh (cầu sức khỏe), trong hội có múa khèn.",
        diemCham: [
          { x: 24, y: 40, glyph: "neu", ten: "Cây nêu Gầu Tào", tt: "Cây nêu dựng giữa đồi cao là tâm điểm của lễ hội Gầu Tào — nơi mọi người hướng về để cầu phúc, cầu sức khỏe cho năm mới." },
          { x: 52, y: 62, glyph: "doi", ten: "Đồi hội cao", tt: "Hội Gầu Tào mở trên đồi cao thoáng đãng — từ đây nhìn xuống, bản làng lên đèn như sao sa." },
          { x: 78, y: 38, glyph: "khen", ten: "Khèn trong đêm hội", tt: "Trong đêm hội, tiếng khèn không dứt — các chàng trai thi múa khèn, xoay người điêu luyện giữa vòng người cổ vũ." }
        ]
      }
    ]
  },
  {
    id: "dao-do",
    nhanVat: "người Dao Đỏ ở bản núi cao",
    ten: "Một ngày làm người Dao Đỏ",
    moTa: "Chạm vào các điểm sáng để khám phá nghệ thuật thêu đỏ, nghề bạc, giấy dó và chữ Nôm Dao; tự chọn lối đi và thử giã vỏ dó làm giấy.",
    mau: "#a31621",
    ket: "Một ngày cùng người Dao Đỏ khép lại bên bếp lửa — khéo tay, trọng chữ nghĩa và giữ gìn nếp nhà là điều bạn nhớ nhất.",
    canh: [
      {
        buoi: "Sáng", tieuDe: "Ngồi thêu trang phục",
        noiDung: "Sáng sớm trong bản núi cao, bạn ngồi bên hiên nhà thêu trang phục. Từng mũi chỉ đỏ nổi bật trên nền áo chàm, bên cạnh là chiếc khăn vấn cầu kỳ.",
        biet: "Trang phục Dao Đỏ có 5 màu cơ bản, chủ đạo là đỏ; áo dài tứ thân chàm/đen thêu chỉ đỏ. Sau lưng áo nam thêu “ấn Bàn Vương” — dấu ấn thiêng tưởng nhớ tổ tiên Bàn Vương.",
        diemCham: [
          { x: 22, y: 42, glyph: "kim", ten: "Kim thêu chỉ đỏ", tt: "Mũi kim chậm mà chắc — một bộ trang phục đẹp là kết quả của nhiều tháng thêu tay kiên nhẫn của người phụ nữ Dao Đỏ." },
          { x: 52, y: 62, glyph: "khan-van", ten: "Khăn vấn Dao Đỏ", tt: "Chiếc khăn vấn cầu kỳ, công phu là điểm nhận diện nổi bật nhất của người phụ nữ Dao Đỏ." },
          { x: 79, y: 38, glyph: "an", ten: "Ấn Bàn Vương", tt: "Sau lưng áo nam thêu “ấn Bàn Vương” — dấu ấn thiêng tưởng nhớ tổ tiên Bàn Vương của người Dao." }
        ],
        nhanh: {
          cauHoi: "Buổi sáng bên hiên nhà, bạn muốn thử việc gì?",
          luaChon: [
            { text: "Cầm kim thêu thêm một đường chỉ đỏ", canh: {
              buoi: "Sáng", tieuDe: "Mũi kim đầu ngày",
              noiDung: "Bạn cầm kim, thêu chậm rãi từng mũi chỉ đỏ lên nền áo chàm. Đường thêu chưa thẳng lắm, nhưng các chị cười khen: thêu là nghề của sự kiên nhẫn.",
              biet: "Con gái Dao Đỏ học thêu từ nhỏ — tự tay thêu bộ trang phục cho ngày cưới là truyền thống lâu đời.",
              diemCham: [
                { x: 32, y: 44, glyph: "kim", ten: "Đường chỉ đầu tiên", tt: "Đường chỉ thêu tay không cần vẽ mẫu trước — hoa văn nằm trong trí nhớ truyền từ mẹ sang con." },
                { x: 70, y: 40, glyph: "tho", ten: "Nền áo chàm", tt: "Áo nhuộm chàm xanh đen làm nền cho chỉ đỏ nổi bật — cặp màu chàm – đỏ là “chữ ký” của trang phục Dao Đỏ." }
              ] } },
            { text: "Học cách vấn khăn cầu kỳ của người Dao Đỏ", canh: {
              buoi: "Sáng", tieuDe: "Chiếc khăn vấn",
              noiDung: "Bạn được hướng dẫn vấn khăn từng lớp, từng nếp. Nhìn trong gương, chiếc khăn cao cầu kỳ khiến bạn trông thật khác — đúng dáng người phụ nữ Dao Đỏ ngày hội.",
              biet: "Khăn vấn của phụ nữ Dao Đỏ gồm nhiều lớp vải xếp công phu, là phần tốn công nhất trong bộ trang phục.",
              diemCham: [
                { x: 32, y: 42, glyph: "khan-van", ten: "Nếp khăn", tt: "Mỗi nếp gấp đều có thứ tự — vấn sai một lớp là phải tháo ra vấn lại từ đầu." },
                { x: 70, y: 40, glyph: "vong-bac", ten: "Vòng bạc kèm khăn", tt: "Ngày hội, khăn vấn thường đi cùng vòng cổ bạc và cúc hoa bạc — bộ trang sức làm nổi bật cả khuôn mặt." }
              ] } }
          ]
        }
      },
      {
        buoi: "Trưa", tieuDe: "Đi chợ mua bạc",
        noiDung: "Trưa, bạn xuống chợ phiên chọn mua bạc: vòng cổ, cúc hoa bạc sáng lấp lánh trên sạp hàng. Bạc vừa là trang sức, vừa là của để dành của gia đình.",
        biet: "Người Dao giỏi làm bạc ở Mường Hum và chạm khắc bạc. Trên trang phục Dao Đỏ, nẹp cổ và ngực áo đính hạt cườm cùng cúc hoa bạc.",
        diemCham: [
          { x: 22, y: 42, glyph: "vong-bac", ten: "Vòng cổ bạc", tt: "Vòng bạc đeo lên cổ áo đỏ nổi bật hẳn lên — vừa đẹp, vừa là niềm tự hào của người thợ bạc Dao." },
          { x: 52, y: 62, glyph: "cuc-bac", ten: "Cúc hoa bạc", tt: "Cúc hoa bạc đính trên ngực áo chàm thêu chỉ đỏ làm bộ trang phục Dao Đỏ thêm phần lộng lẫy." },
          { x: 79, y: 38, glyph: "sap-bac", ten: "Sạp bạc Mường Hum", tt: "Vùng Mường Hum nổi tiếng nghề làm bạc của người Dao — sạp bạc ở chợ phiên lúc nào cũng đông người ngắm và chọn." }
        ]
      },
      {
        buoi: "Chiều", tieuDe: "Xem làm giấy dó",
        noiDung: "Chiều, bạn theo mọi người xem làm giấy dó từ vỏ cây rừng. Tờ giấy mỏng mà dai, phơi khô sẽ dùng để viết chữ và vẽ tranh thờ.",
        biet: "Làm giấy dó là nghề thủ công của người Dao. Chữ Nôm Dao được người Dao dùng để ghi chép gia phả dòng họ và vẽ tranh thờ — là kho lưu giữ tri thức và tín ngưỡng truyền đời.",
        diemCham: [
          { x: 22, y: 42, glyph: "vo-cay", ten: "Vỏ cây dó", tt: "Vỏ cây dó được ngâm, giã nhuyễn thành bột — lát nữa bạn sẽ tự tay thử giã!" },
          { x: 52, y: 62, glyph: "giay", ten: "Tờ giấy dó phơi nắng", tt: "Giấy dó mỏng mà dai, phơi khô dưới nắng chiều. Phải thật khéo tay mới không làm rách tờ giấy còn ướt." },
          { x: 79, y: 38, glyph: "chu", ten: "Chữ Nôm Dao", tt: "Từng nét chữ Nôm Dao ghi lại gia phả dòng họ — cuốn sách cũ mà chứa cả lịch sử của một gia đình." }
        ],
        thaoTac: { loai: "gia", tieuDe: "Thử giã vỏ dó làm giấy", huongDan: "Bấm vào cối theo nhịp vòng sáng để giã bột vỏ dó. Giã đủ 8 nhịp là bột giấy mịn sẵn sàng để tráng thành tờ giấy dó!", mucTieu: 8, xong: "Bột dó đã mịn! Người thợ tráng ngay thành một tờ giấy và tặng bạn làm kỷ niệm." }
      },
      {
        buoi: "Tối", tieuDe: "Bên bếp lửa, nghe kể về lễ cấp sắc",
        noiDung: "Tối, bên bếp lửa ấm, ông bà kể cho bạn nghe về lễ cấp sắc — lễ trưởng thành thiêng liêng của con trai Dao Đỏ. Mọi người lắng nghe trang trọng, hiểu thêm nếp nhà và đạo lý làm người.",
        biet: "Lễ cấp sắc là lễ trưởng thành của nam giới Dao Đỏ. Các nghi lễ thiêng của người Dao cần được tìm hiểu một cách trang trọng và tôn trọng.",
        diemCham: [
          { x: 24, y: 44, glyph: "bep", ten: "Bếp lửa nhà Dao", tt: "Bếp lửa giữa nhà là nơi sum họp mỗi tối — chuyện xưa, chuyện bản làng đều được kể bên bếp lửa." },
          { x: 52, y: 62, glyph: "chu", ten: "Sách gia phả", tt: "Cuốn sách chữ Nôm Dao ghi gia phả dòng họ được giữ gìn trang trọng — là “căn cước” tinh thần của mỗi gia đình." },
          { x: 78, y: 40, glyph: "tranh", ten: "Tranh thờ", tt: "Tranh thờ vẽ trên giấy dó là phần thiêng trong đời sống tín ngưỡng người Dao — chỉ được mở ra trong dịp lễ trọng." }
        ]
      }
    ]
  }
];
