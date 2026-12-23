/* Service worker — cache app "LÀO CAI CULTURE" để chạy offline
   (vùng cao mạng yếu, phòng học không wifi).
   Phông chữ toàn app là Times New Roman (font hệ thống) nên không cần nhúng font.
   v104 — TỐI ƯU LẦN MỞ ĐẦU TRÊN ĐIỆN THOẠI (học sinh mở app bằng điện
   thoại qua mã QR, mạng di động chậm): lúc cài đặt CHỈ precache PHẦN
   LÕI (trang, dữ liệu, ảnh giao diện nhỏ, ảnh chụp thật, nhạc, ảnh nhỏ
   phòng trưng bày, manifest + biểu tượng cài app). Tài nguyên NẶNG —
   7 video (~57 MB), 80 ảnh lớn phòng trưng bày (-l.jpg) và file của 4
   game — chuyển sang TẢI LƯỜI: chỉ tải khi người dùng mở đúng mục đó
   (cơ chế cache-on-fetch ở tầng fetch + cơ chế tự lưu kho sẵn có của
   app cho video/game), tải xong lưu vào kho offline như cũ nên lần sau
   tắt mạng vẫn dùng được. Lần mở đầu vì thế nhẹ đi rất nhiều, không
   còn phải chờ tải video/game mới vào được app.
   Chiến lược: cache-first cho mọi tài nguyên cùng nguồn; khi có bản mới,
   đổi số phiên bản CACHE_VERSION để làm mới cache. */
var CACHE_VERSION = "vh-laocai-v120";
/* Trang báo lỗi RIÊNG cho khung bản đồ địa hình khi cả cache lẫn mạng đều
   không lấy được file bản đồ (vd mở app offline mà bản đồ chưa kịp lưu).
   Các bản ≤ v40 dùng chung đường dự phòng của trang chính cho MỌI yêu cầu:
   khung iframe có thể nhận index.html, một phản hồi rỗng 504, hoặc không
   nhận được gì (respondWith trả về undefined) → khung trắng trơn không
   chữ, không lỗi — đúng triệu chứng người dùng chụp gửi. Nay khung bản đồ
   luôn nhận được một trang HTML đọc được, ghi rõ lý do và cách xử lý. */
var MAP_ERR_HTML = "<!DOCTYPE html><html lang=\"vi\"><head><meta charset=\"utf-8\">" +
  "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">" +
  "<title>Chưa tải được bản đồ</title>" +
  "<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;" +
  "background:#fdf6ec;font-family:Georgia,serif;color:#20242e;padding:24px;box-sizing:border-box}" +
  ".box{max-width:520px;text-align:center}h1{font-size:22px;margin:0 0 12px}" +
  "p{font-size:16px;line-height:1.6;margin:0}</style></head><body><div class=\"box\">" +
  "<h1>Chưa tải được bản đồ địa hình</h1>" +
  "<p>Thiết bị đang không có mạng và bản đồ chưa được lưu sẵn trên máy, nên khung bản đồ chưa có gì để vẽ. " +
  "Hãy kết nối mạng rồi bấm nút “Tải lại bản đồ địa hình” ở ngay dưới khung bản đồ.</p>" +
  "</div></body></html>";
/* Trang báo lỗi RIÊNG cho khung GAME khi cả cache lẫn mạng đều không lấy
   được file game (vd máy đã xóa cache cũ ở bước kích hoạt nhưng lượt cài
   mới chập chờn nên chưa kịp lưu game). Trước v78, đường dự phòng chung
   trả về một phản hồi 504 RỖNG cho khung game: khung nhận trang trống,
   app kiểm tra mãi vẫn thấy trống nên treo màn hình "Chưa tải được game"
   và nút "Tải lại game" chỉ hỏi lại đúng service worker đang thiếu file
   đó — không bao giờ khỏi. Nay khung game luôn nhận được một trang HTML
   đọc được, ghi rõ lý do và cách xử lý. */
var GAME_ERR_HTML = "<!DOCTYPE html><html lang=\"vi\"><head><meta charset=\"utf-8\">" +
  "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">" +
  "<title>Chưa tải được game</title>" +
  "<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;" +
  "background:#fdf6ec;font-family:Georgia,serif;color:#20242e;padding:24px;box-sizing:border-box}" +
  ".box{max-width:520px;text-align:center}h1{font-size:22px;margin:0 0 12px}" +
  "p{font-size:16px;line-height:1.6;margin:0}</style></head><body><div class=\"box\">" +
  "<h1>Game chưa được lưu trên máy này</h1>" +
  "<p>Thiết bị đang không tải được file game và máy cũng chưa lưu sẵn game này. " +
  "Hãy kết nối mạng, thoát game rồi bấm “Chơi ngay” lại — app sẽ tự tải game về máy, những lần sau chơi không cần mạng.</p>" +
  "</div></body></html>";
/* File âm thanh thật — nạp riêng từng file: file nào thầy cô chưa chép vào
   assets/audio/ thì bỏ qua, không làm hỏng cache chính của app. */
var AUDIO_FILES = [
  "./assets/audio/khen-hmong.mp3",
  "./assets/audio/pi-thai.mp3",
  "./assets/audio/hat-then.mp3",
  "./assets/audio/nhac-xoe.mp3",
  /* 5 bản Khắp Thái (hồ sơ người Thái) — nguồn: Nghệ nhân ưu tú
     Điêu Thị Xiêng đã kiểm chứng. */
  "./assets/audio/nhinh-3-gioi.mp3",
  "./assets/audio/nhuong-song-chua-huon.mp3",
  "./assets/audio/pu-lai-co-mon.mp3",
  "./assets/audio/pu-phua-ly-mua-nao.mp3",
  "./assets/audio/phua-chang-bieu.mp3",
  /* v120: 146 file phát âm tiếng Anh thu sẵn (Góc đa ngữ, tab TIẾNG
     ANH) — precache cùng nhạc để tắt mạng trong lớp vẫn bấm loa
     nghe được ngay lần đầu. */
  "./assets/audio-anh/en-001.mp3",
  "./assets/audio-anh/en-002.mp3",
  "./assets/audio-anh/en-003.mp3",
  "./assets/audio-anh/en-004.mp3",
  "./assets/audio-anh/en-005.mp3",
  "./assets/audio-anh/en-006.mp3",
  "./assets/audio-anh/en-007.mp3",
  "./assets/audio-anh/en-008.mp3",
  "./assets/audio-anh/en-009.mp3",
  "./assets/audio-anh/en-010.mp3",
  "./assets/audio-anh/en-011.mp3",
  "./assets/audio-anh/en-012.mp3",
  "./assets/audio-anh/en-013.mp3",
  "./assets/audio-anh/en-014.mp3",
  "./assets/audio-anh/en-015.mp3",
  "./assets/audio-anh/en-016.mp3",
  "./assets/audio-anh/en-017.mp3",
  "./assets/audio-anh/en-018.mp3",
  "./assets/audio-anh/en-019.mp3",
  "./assets/audio-anh/en-020.mp3",
  "./assets/audio-anh/en-021.mp3",
  "./assets/audio-anh/en-022.mp3",
  "./assets/audio-anh/en-023.mp3",
  "./assets/audio-anh/en-024.mp3",
  "./assets/audio-anh/en-025.mp3",
  "./assets/audio-anh/en-026.mp3",
  "./assets/audio-anh/en-027.mp3",
  "./assets/audio-anh/en-028.mp3",
  "./assets/audio-anh/en-029.mp3",
  "./assets/audio-anh/en-030.mp3",
  "./assets/audio-anh/en-031.mp3",
  "./assets/audio-anh/en-032.mp3",
  "./assets/audio-anh/en-033.mp3",
  "./assets/audio-anh/en-034.mp3",
  "./assets/audio-anh/en-035.mp3",
  "./assets/audio-anh/en-036.mp3",
  "./assets/audio-anh/en-037.mp3",
  "./assets/audio-anh/en-038.mp3",
  "./assets/audio-anh/en-039.mp3",
  "./assets/audio-anh/en-040.mp3",
  "./assets/audio-anh/en-041.mp3",
  "./assets/audio-anh/en-042.mp3",
  "./assets/audio-anh/en-043.mp3",
  "./assets/audio-anh/en-044.mp3",
  "./assets/audio-anh/en-045.mp3",
  "./assets/audio-anh/en-046.mp3",
  "./assets/audio-anh/en-047.mp3",
  "./assets/audio-anh/en-048.mp3",
  "./assets/audio-anh/en-049.mp3",
  "./assets/audio-anh/en-050.mp3",
  "./assets/audio-anh/en-051.mp3",
  "./assets/audio-anh/en-052.mp3",
  "./assets/audio-anh/en-053.mp3",
  "./assets/audio-anh/en-054.mp3",
  "./assets/audio-anh/en-055.mp3",
  "./assets/audio-anh/en-056.mp3",
  "./assets/audio-anh/en-057.mp3",
  "./assets/audio-anh/en-058.mp3",
  "./assets/audio-anh/en-059.mp3",
  "./assets/audio-anh/en-060.mp3",
  "./assets/audio-anh/en-061.mp3",
  "./assets/audio-anh/en-062.mp3",
  "./assets/audio-anh/en-063.mp3",
  "./assets/audio-anh/en-064.mp3",
  "./assets/audio-anh/en-065.mp3",
  "./assets/audio-anh/en-066.mp3",
  "./assets/audio-anh/en-067.mp3",
  "./assets/audio-anh/en-068.mp3",
  "./assets/audio-anh/en-069.mp3",
  "./assets/audio-anh/en-070.mp3",
  "./assets/audio-anh/en-071.mp3",
  "./assets/audio-anh/en-072.mp3",
  "./assets/audio-anh/en-073.mp3",
  "./assets/audio-anh/en-074.mp3",
  "./assets/audio-anh/en-075.mp3",
  "./assets/audio-anh/en-076.mp3",
  "./assets/audio-anh/en-077.mp3",
  "./assets/audio-anh/en-078.mp3",
  "./assets/audio-anh/en-079.mp3",
  "./assets/audio-anh/en-080.mp3",
  "./assets/audio-anh/en-081.mp3",
  "./assets/audio-anh/en-082.mp3",
  "./assets/audio-anh/en-083.mp3",
  "./assets/audio-anh/en-084.mp3",
  "./assets/audio-anh/en-085.mp3",
  "./assets/audio-anh/en-086.mp3",
  "./assets/audio-anh/en-087.mp3",
  "./assets/audio-anh/en-088.mp3",
  "./assets/audio-anh/en-089.mp3",
  "./assets/audio-anh/en-090.mp3",
  "./assets/audio-anh/en-091.mp3",
  "./assets/audio-anh/en-092.mp3",
  "./assets/audio-anh/en-093.mp3",
  "./assets/audio-anh/en-094.mp3",
  "./assets/audio-anh/en-095.mp3",
  "./assets/audio-anh/en-096.mp3",
  "./assets/audio-anh/en-097.mp3",
  "./assets/audio-anh/en-098.mp3",
  "./assets/audio-anh/en-099.mp3",
  "./assets/audio-anh/en-100.mp3",
  "./assets/audio-anh/en-101.mp3",
  "./assets/audio-anh/en-102.mp3",
  "./assets/audio-anh/en-103.mp3",
  "./assets/audio-anh/en-104.mp3",
  "./assets/audio-anh/en-105.mp3",
  "./assets/audio-anh/en-106.mp3",
  "./assets/audio-anh/en-107.mp3",
  "./assets/audio-anh/en-108.mp3",
  "./assets/audio-anh/en-109.mp3",
  "./assets/audio-anh/en-110.mp3",
  "./assets/audio-anh/en-111.mp3",
  "./assets/audio-anh/en-112.mp3",
  "./assets/audio-anh/en-113.mp3",
  "./assets/audio-anh/en-114.mp3",
  "./assets/audio-anh/en-115.mp3",
  "./assets/audio-anh/en-116.mp3",
  "./assets/audio-anh/en-117.mp3",
  "./assets/audio-anh/en-118.mp3",
  "./assets/audio-anh/en-119.mp3",
  "./assets/audio-anh/en-120.mp3",
  "./assets/audio-anh/en-121.mp3",
  "./assets/audio-anh/en-122.mp3",
  "./assets/audio-anh/en-123.mp3",
  "./assets/audio-anh/en-124.mp3",
  "./assets/audio-anh/en-125.mp3",
  "./assets/audio-anh/en-126.mp3",
  "./assets/audio-anh/en-127.mp3",
  "./assets/audio-anh/en-128.mp3",
  "./assets/audio-anh/en-129.mp3",
  "./assets/audio-anh/en-130.mp3",
  "./assets/audio-anh/en-131.mp3",
  "./assets/audio-anh/en-132.mp3",
  "./assets/audio-anh/en-133.mp3",
  "./assets/audio-anh/en-134.mp3",
  "./assets/audio-anh/en-135.mp3",
  "./assets/audio-anh/en-136.mp3",
  "./assets/audio-anh/en-137.mp3",
  "./assets/audio-anh/en-138.mp3",
  "./assets/audio-anh/en-139.mp3",
  "./assets/audio-anh/en-140.mp3",
  "./assets/audio-anh/en-141.mp3",
  "./assets/audio-anh/en-142.mp3",
  "./assets/audio-anh/en-143.mp3",
  "./assets/audio-anh/en-144.mp3",
  "./assets/audio-anh/en-145.mp3",
  "./assets/audio-anh/en-146.mp3"
];
/* Video thật trong hồ sơ người H'Mông:
   6 video khèn – sáo (mạch Dân ca & nhạc cụ) và video lễ cúng cây chè tổ
   (mạch Lễ hội). File đã chỉnh to tiếng -16 LUFS, H.264.
   v104: KHÔNG còn precache lúc cài (tổng ~57 MB làm lần mở đầu trên
   điện thoại rất nặng). Video tải LƯỜI theo đúng cơ chế app đã có:
   học sinh bấm xem video nào, app tải video đó từ mạng và tự lưu
   ngược vào kho (luuVideoVaoKho trong index.html) — lần sau tắt mạng
   mở lại vẫn xem được video đã từng xem. Danh sách này giữ lại để
   ghi rõ phạm vi tài nguyên nặng tải lười. */
var VIDEO_FILES = [
  "./assets/video/khen-sao-mong-1.mp4",
  "./assets/video/khen-sao-mong-2.mp4",
  "./assets/video/khen-sao-mong-3.mp4",
  "./assets/video/khen-sao-mong-4.mp4",
  "./assets/video/khen-sao-mong-5.mp4",
  "./assets/video/khen-sao-mong-6.mp4",
  "./assets/video/le-cung-cay-che-to.mp4"
];
/* v60: phông chữ của hai game (Baloo 2 + Nunito; Playfair Display +
   Be Vietnam Pro) đã được tải về đóng gói trong assets/fonts/ của
   từng game thay cho Google Fonts — trước đây đây là chỗ DUY NHẤT
   còn phải gọi ra ngoài mạng, mất mạng là game rớt sang phông hệ
   thống. Nay toàn app không còn bất kỳ yêu cầu mạng ngoài nào. */
/* Bốn game cài thẳng trong app (phân khu Trò chơi). Mỗi game có thư mục
   riêng kèm bản thư viện 3D của riêng nó (chạy trong các khung riêng
   nên không xung đột).
   v104: KHÔNG còn precache lúc cài. File game tải LƯỜI: học sinh mở
   mục Trò chơi, app tự nạp trước phần lõi của 4 game qua service
   worker (warmFetch trong index.html) và khung game tải nốt phần còn
   lại khi bấm "Chơi ngay" — mọi file đi qua tầng fetch đều được lưu
   vào kho, nên game đã mở một lần khi có mạng thì lần sau tắt mạng
   vẫn chơi được như cũ. Danh sách này giữ lại để ghi rõ phạm vi
   tài nguyên game tải lười. */
var GAME_FILES = [
  "./assets/game-ky-thu/index.html",
  "./assets/game-ky-thu/assets/three.min.js",
  "./assets/game-ky-thu/assets/bg-level1.webp",
  "./assets/game-ky-thu/assets/bg-level2.webp",
  "./assets/game-ky-thu/assets/bg-level3.webp",
  "./assets/game-ky-thu/assets/bg-level4.webp",
  "./assets/game-ky-thu/assets/bgm-start.mp3",
  "./assets/game-ky-thu/assets/bgm-ai1.mp3",
  "./assets/game-ky-thu/assets/bgm-ai2.mp3",
  "./assets/game-ky-thu/assets/bgm-ai3.mp3",
  "./assets/game-ky-thu/assets/bgm-ai4.mp3",
  "./assets/game-ky-thu/assets/hero-male.webp",
  "./assets/game-ky-thu/assets/hero-female.webp",
  "./assets/game-ky-thu/assets/fonts/fonts.css",
  "./assets/game-ky-thu/assets/fonts/baloo-600-latin-ext.woff2",
  "./assets/game-ky-thu/assets/fonts/baloo-600-latin.woff2",
  "./assets/game-ky-thu/assets/fonts/baloo-600-vietnamese.woff2",
  "./assets/game-ky-thu/assets/fonts/baloo-700-latin-ext.woff2",
  "./assets/game-ky-thu/assets/fonts/baloo-700-latin.woff2",
  "./assets/game-ky-thu/assets/fonts/baloo-700-vietnamese.woff2",
  "./assets/game-ky-thu/assets/fonts/baloo-800-latin-ext.woff2",
  "./assets/game-ky-thu/assets/fonts/baloo-800-latin.woff2",
  "./assets/game-ky-thu/assets/fonts/baloo-800-vietnamese.woff2",
  "./assets/game-ky-thu/assets/fonts/nunito-500-latin-ext.woff2",
  "./assets/game-ky-thu/assets/fonts/nunito-500-latin.woff2",
  "./assets/game-ky-thu/assets/fonts/nunito-500-vietnamese.woff2",
  "./assets/game-ky-thu/assets/fonts/nunito-600-latin-ext.woff2",
  "./assets/game-ky-thu/assets/fonts/nunito-600-latin.woff2",
  "./assets/game-ky-thu/assets/fonts/nunito-600-vietnamese.woff2",
  "./assets/game-ky-thu/assets/fonts/nunito-700-latin-ext.woff2",
  "./assets/game-ky-thu/assets/fonts/nunito-700-latin.woff2",
  "./assets/game-ky-thu/assets/fonts/nunito-700-vietnamese.woff2",
  "./assets/game-ky-thu/assets/fonts/nunito-800-latin-ext.woff2",
  "./assets/game-ky-thu/assets/fonts/nunito-800-latin.woff2",
  "./assets/game-ky-thu/assets/fonts/nunito-800-vietnamese.woff2",
  "./assets/game-xoe-thai/index.html",
  "./assets/game-xoe-thai/assets/three.min.js",
  "./assets/game-xoe-thai/assets/bong-ma.jpg",
  "./assets/game-xoe-thai/assets/canh-muong-lo.jpg",
  "./assets/game-xoe-thai/assets/nha-det.jpg",
  "./assets/game-xoe-thai/assets/nhac-xoe.mp3",
  "./assets/game-xoe-thai/assets/nhan-vat-nam.jpg",
  "./assets/game-xoe-thai/assets/nhan-vat-nu.jpg",
  "./assets/game-xoe-thai/assets/poster.jpg",
  "./assets/game-xoe-thai/assets/trang-xoe.jpg",
  "./assets/game-xoe-thai/assets/fonts/fonts.css",
  "./assets/game-xoe-thai/assets/fonts/bevn-400-latin-ext.woff2",
  "./assets/game-xoe-thai/assets/fonts/bevn-400-latin.woff2",
  "./assets/game-xoe-thai/assets/fonts/bevn-400-vietnamese.woff2",
  "./assets/game-xoe-thai/assets/fonts/bevn-500-latin-ext.woff2",
  "./assets/game-xoe-thai/assets/fonts/bevn-500-latin.woff2",
  "./assets/game-xoe-thai/assets/fonts/bevn-500-vietnamese.woff2",
  "./assets/game-xoe-thai/assets/fonts/bevn-600-latin-ext.woff2",
  "./assets/game-xoe-thai/assets/fonts/bevn-600-latin.woff2",
  "./assets/game-xoe-thai/assets/fonts/bevn-600-vietnamese.woff2",
  "./assets/game-xoe-thai/assets/fonts/bevn-700-latin-ext.woff2",
  "./assets/game-xoe-thai/assets/fonts/bevn-700-latin.woff2",
  "./assets/game-xoe-thai/assets/fonts/bevn-700-vietnamese.woff2",
  "./assets/game-xoe-thai/assets/fonts/bevn-800-latin-ext.woff2",
  "./assets/game-xoe-thai/assets/fonts/bevn-800-latin.woff2",
  "./assets/game-xoe-thai/assets/fonts/bevn-800-vietnamese.woff2",
  "./assets/game-xoe-thai/assets/fonts/playfair-600-italic-latin-ext.woff2",
  "./assets/game-xoe-thai/assets/fonts/playfair-600-italic-latin.woff2",
  "./assets/game-xoe-thai/assets/fonts/playfair-600-italic-vietnamese.woff2",
  "./assets/game-xoe-thai/assets/fonts/playfair-600-latin-ext.woff2",
  "./assets/game-xoe-thai/assets/fonts/playfair-600-latin.woff2",
  "./assets/game-xoe-thai/assets/fonts/playfair-600-vietnamese.woff2",
  "./assets/game-xoe-thai/assets/fonts/playfair-800-italic-latin-ext.woff2",
  "./assets/game-xoe-thai/assets/fonts/playfair-800-italic-latin.woff2",
  "./assets/game-xoe-thai/assets/fonts/playfair-800-italic-vietnamese.woff2",
  "./assets/game-xoe-thai/assets/fonts/playfair-800-latin-ext.woff2",
  "./assets/game-xoe-thai/assets/fonts/playfair-800-latin.woff2",
  "./assets/game-xoe-thai/assets/fonts/playfair-800-vietnamese.woff2",
  /* Game thứ ba "Hương Cốm Bản Thái — Làng Nghề Cốm Tây Bắc" (v75):
     game 3D Three.js mô phỏng 5 bước làm cốm của người Thái, 1 file HTML
     đã nhúng sẵn Tailwind đã biên dịch + bản Three.js r128 đóng gói riêng
     trong thư mục game (đúng phiên bản file gốc dùng qua CDN, cùng bản
     với game Kỳ Thú) — không còn phụ thuộc CDN nào, âm thanh tổng hợp
     bằng Web Audio nên không có file phụ nào khác. */
  "./assets/game-huong-com/index.html",
  "./assets/game-huong-com/assets/three.min.js",
  /* Game thứ tư "Hành Trình Sắc Màu Lào Cai — 10 Phường Tỉnh Lào Cai
     Mới" (v79): game đố vui về 10 phường của tỉnh Lào Cai mới, 1 file HTML
     duy nhất đã nhúng sẵn Tailwind đã biên dịch + dùng chung bộ phông
     đóng gói Be Vietnam Pro / Playfair Display như game Xòe Thái
     — không còn phụ thuộc CDN nào, hình ảnh vẽ bằng canvas và âm
     thanh tổng hợp bằng Web Audio nên không có file phụ nào khác. */
  "./assets/game-sac-mau/index.html",
  "./assets/game-sac-mau/assets/fonts/fonts.css",
  "./assets/game-sac-mau/assets/fonts/bevn-400-latin-ext.woff2",
  "./assets/game-sac-mau/assets/fonts/bevn-400-latin.woff2",
  "./assets/game-sac-mau/assets/fonts/bevn-400-vietnamese.woff2",
  "./assets/game-sac-mau/assets/fonts/bevn-500-latin-ext.woff2",
  "./assets/game-sac-mau/assets/fonts/bevn-500-latin.woff2",
  "./assets/game-sac-mau/assets/fonts/bevn-500-vietnamese.woff2",
  "./assets/game-sac-mau/assets/fonts/bevn-600-latin-ext.woff2",
  "./assets/game-sac-mau/assets/fonts/bevn-600-latin.woff2",
  "./assets/game-sac-mau/assets/fonts/bevn-600-vietnamese.woff2",
  "./assets/game-sac-mau/assets/fonts/bevn-700-latin-ext.woff2",
  "./assets/game-sac-mau/assets/fonts/bevn-700-latin.woff2",
  "./assets/game-sac-mau/assets/fonts/bevn-700-vietnamese.woff2",
  "./assets/game-sac-mau/assets/fonts/bevn-800-latin-ext.woff2",
  "./assets/game-sac-mau/assets/fonts/bevn-800-latin.woff2",
  "./assets/game-sac-mau/assets/fonts/bevn-800-vietnamese.woff2",
  "./assets/game-sac-mau/assets/fonts/playfair-600-italic-latin-ext.woff2",
  "./assets/game-sac-mau/assets/fonts/playfair-600-italic-latin.woff2",
  "./assets/game-sac-mau/assets/fonts/playfair-600-italic-vietnamese.woff2",
  "./assets/game-sac-mau/assets/fonts/playfair-600-latin-ext.woff2",
  "./assets/game-sac-mau/assets/fonts/playfair-600-latin.woff2",
  "./assets/game-sac-mau/assets/fonts/playfair-600-vietnamese.woff2",
  "./assets/game-sac-mau/assets/fonts/playfair-800-italic-latin-ext.woff2",
  "./assets/game-sac-mau/assets/fonts/playfair-800-italic-latin.woff2",
  "./assets/game-sac-mau/assets/fonts/playfair-800-italic-vietnamese.woff2",
  "./assets/game-sac-mau/assets/fonts/playfair-800-latin-ext.woff2",
  "./assets/game-sac-mau/assets/fonts/playfair-800-latin.woff2",
  "./assets/game-sac-mau/assets/fonts/playfair-800-vietnamese.woff2",
  /* v97: bộ ảnh AI của game Sắc Màu — ảnh bìa màn mở đầu, nền vinh
     danh, 10 hình phường và 13 nền câu hỏi; precache cùng game để xem
     được khi tắt mạng như mọi tài nguyên game khác. */
  "./assets/game-sac-mau/assets/bia-mo-dau.jpg",
  "./assets/game-sac-mau/assets/nen-vinh-danh.jpg",
  "./assets/game-sac-mau/assets/phuong-nghia-lo.jpg",
  "./assets/game-sac-mau/assets/phuong-trung-tam.jpg",
  "./assets/game-sac-mau/assets/phuong-cau-thia.jpg",
  "./assets/game-sac-mau/assets/phuong-van-phu.jpg",
  "./assets/game-sac-mau/assets/phuong-yen-bai.jpg",
  "./assets/game-sac-mau/assets/phuong-nam-cuong.jpg",
  "./assets/game-sac-mau/assets/phuong-au-lau.jpg",
  "./assets/game-sac-mau/assets/phuong-cam-duong.jpg",
  "./assets/game-sac-mau/assets/phuong-lao-cai.jpg",
  "./assets/game-sac-mau/assets/phuong-sa-pa.jpg",
  "./assets/game-sac-mau/assets/canh-cau-1.jpg",
  "./assets/game-sac-mau/assets/canh-cau-2.jpg",
  "./assets/game-sac-mau/assets/canh-cau-3.jpg",
  "./assets/game-sac-mau/assets/canh-cau-4.jpg",
  "./assets/game-sac-mau/assets/canh-cau-5.jpg",
  "./assets/game-sac-mau/assets/canh-cau-6.jpg",
  "./assets/game-sac-mau/assets/canh-cau-7.jpg",
  "./assets/game-sac-mau/assets/canh-cau-8.jpg",
  "./assets/game-sac-mau/assets/canh-cau-9.jpg",
  "./assets/game-sac-mau/assets/canh-cau-10.jpg",
  "./assets/game-sac-mau/assets/canh-cau-11.jpg",
  "./assets/game-sac-mau/assets/canh-cau-12.jpg",
  "./assets/game-sac-mau/assets/canh-cau-13.jpg"
];
/* Phòng trưng bày: 80 ảnh NHỎ (bản lưới) của 3 nhóm Thiên nhiên – Con
   người – Lao động, precache để mở lưới ảnh được cả khi không có mạng.
   Bản LỚN (-l) nằm ở danh sách GALLERY_LARGE_FILES ngay dưới đây. */
var GALLERY_FILES = [
  "./assets/trung-bay/anh-001-n.webp",
  "./assets/trung-bay/anh-002-n.webp",
  "./assets/trung-bay/anh-003-n.webp",
  "./assets/trung-bay/anh-004-n.webp",
  "./assets/trung-bay/anh-005-n.webp",
  "./assets/trung-bay/anh-006-n.webp",
  "./assets/trung-bay/anh-007-n.webp",
  "./assets/trung-bay/anh-008-n.webp",
  "./assets/trung-bay/anh-009-n.webp",
  "./assets/trung-bay/anh-010-n.webp",
  "./assets/trung-bay/anh-011-n.webp",
  "./assets/trung-bay/anh-012-n.webp",
  "./assets/trung-bay/anh-013-n.webp",
  "./assets/trung-bay/anh-014-n.webp",
  "./assets/trung-bay/anh-015-n.webp",
  "./assets/trung-bay/anh-016-n.webp",
  "./assets/trung-bay/anh-017-n.webp",
  "./assets/trung-bay/anh-018-n.webp",
  "./assets/trung-bay/anh-019-n.webp",
  "./assets/trung-bay/anh-020-n.webp",
  "./assets/trung-bay/anh-021-n.webp",
  "./assets/trung-bay/anh-022-n.webp",
  "./assets/trung-bay/anh-023-n.webp",
  "./assets/trung-bay/anh-024-n.webp",
  "./assets/trung-bay/anh-025-n.webp",
  "./assets/trung-bay/anh-026-n.webp",
  "./assets/trung-bay/anh-027-n.webp",
  "./assets/trung-bay/anh-028-n.webp",
  "./assets/trung-bay/anh-029-n.webp",
  "./assets/trung-bay/anh-030-n.webp",
  "./assets/trung-bay/anh-031-n.webp",
  "./assets/trung-bay/anh-032-n.webp",
  "./assets/trung-bay/anh-033-n.webp",
  "./assets/trung-bay/anh-034-n.webp",
  "./assets/trung-bay/anh-035-n.webp",
  "./assets/trung-bay/anh-036-n.webp",
  "./assets/trung-bay/anh-037-n.webp",
  "./assets/trung-bay/anh-038-n.webp",
  "./assets/trung-bay/anh-039-n.webp",
  "./assets/trung-bay/anh-040-n.webp",
  "./assets/trung-bay/anh-041-n.webp",
  "./assets/trung-bay/anh-042-n.webp",
  "./assets/trung-bay/anh-043-n.webp",
  "./assets/trung-bay/anh-044-n.webp",
  "./assets/trung-bay/anh-045-n.webp",
  "./assets/trung-bay/anh-046-n.webp",
  "./assets/trung-bay/anh-047-n.webp",
  "./assets/trung-bay/anh-048-n.webp",
  "./assets/trung-bay/anh-049-n.webp",
  "./assets/trung-bay/anh-050-n.webp",
  "./assets/trung-bay/anh-051-n.webp",
  "./assets/trung-bay/anh-052-n.webp",
  "./assets/trung-bay/anh-053-n.webp",
  "./assets/trung-bay/anh-054-n.webp",
  "./assets/trung-bay/anh-055-n.webp",
  "./assets/trung-bay/anh-056-n.webp",
  "./assets/trung-bay/anh-057-n.webp",
  "./assets/trung-bay/anh-058-n.webp",
  "./assets/trung-bay/anh-059-n.webp",
  "./assets/trung-bay/anh-060-n.webp",
  "./assets/trung-bay/anh-061-n.webp",
  "./assets/trung-bay/anh-062-n.webp",
  "./assets/trung-bay/anh-063-n.webp",
  "./assets/trung-bay/anh-064-n.webp",
  "./assets/trung-bay/anh-065-n.webp",
  "./assets/trung-bay/anh-066-n.webp",
  "./assets/trung-bay/anh-067-n.webp",
  "./assets/trung-bay/anh-068-n.webp",
  "./assets/trung-bay/anh-069-n.webp",
  "./assets/trung-bay/anh-070-n.webp",
  "./assets/trung-bay/anh-071-n.webp",
  "./assets/trung-bay/anh-072-n.webp",
  "./assets/trung-bay/anh-073-n.webp",
  "./assets/trung-bay/anh-074-n.webp",
  "./assets/trung-bay/anh-075-n.webp",
  "./assets/trung-bay/anh-076-n.webp",
  "./assets/trung-bay/anh-077-n.webp",
  "./assets/trung-bay/anh-078-n.webp",
  "./assets/trung-bay/anh-079-n.webp",
  "./assets/trung-bay/anh-080-n.webp"
];
/* Bản LỚN (-l) của 80 ảnh trưng bày.
   v104: KHÔNG còn precache lúc cài (mỗi bản lớn vài trăm KB, cả bộ
   nặng hơn chục MB — gánh nặng cho lần mở đầu trên điện thoại). Bản
   lớn tải LƯỜI: lưới ảnh dùng bản nhỏ -n.webp (đã precache trong
   GALLERY_FILES), học sinh chạm vào ảnh nào thì bản lớn của ảnh đó
   mới tải và được tầng fetch lưu vào kho cho lần xem sau; khung xem
   lớn trong app còn một lớp dự phòng nữa (tự lùi về bản nhỏ của
   chính ảnh đó khi bản lớn chưa tải được). Danh sách này giữ lại
   để ghi rõ phạm vi tài nguyên tải lười. */
var GALLERY_LARGE_FILES = [
  "./assets/trung-bay/anh-001-l.jpg",
  "./assets/trung-bay/anh-002-l.jpg",
  "./assets/trung-bay/anh-003-l.jpg",
  "./assets/trung-bay/anh-004-l.jpg",
  "./assets/trung-bay/anh-005-l.jpg",
  "./assets/trung-bay/anh-006-l.jpg",
  "./assets/trung-bay/anh-007-l.jpg",
  "./assets/trung-bay/anh-008-l.jpg",
  "./assets/trung-bay/anh-009-l.jpg",
  "./assets/trung-bay/anh-010-l.jpg",
  "./assets/trung-bay/anh-011-l.jpg",
  "./assets/trung-bay/anh-012-l.jpg",
  "./assets/trung-bay/anh-013-l.jpg",
  "./assets/trung-bay/anh-014-l.jpg",
  "./assets/trung-bay/anh-015-l.jpg",
  "./assets/trung-bay/anh-016-l.jpg",
  "./assets/trung-bay/anh-017-l.jpg",
  "./assets/trung-bay/anh-018-l.jpg",
  "./assets/trung-bay/anh-019-l.jpg",
  "./assets/trung-bay/anh-020-l.jpg",
  "./assets/trung-bay/anh-021-l.jpg",
  "./assets/trung-bay/anh-022-l.jpg",
  "./assets/trung-bay/anh-023-l.jpg",
  "./assets/trung-bay/anh-024-l.jpg",
  "./assets/trung-bay/anh-025-l.jpg",
  "./assets/trung-bay/anh-026-l.jpg",
  "./assets/trung-bay/anh-027-l.jpg",
  "./assets/trung-bay/anh-028-l.jpg",
  "./assets/trung-bay/anh-029-l.jpg",
  "./assets/trung-bay/anh-030-l.jpg",
  "./assets/trung-bay/anh-031-l.jpg",
  "./assets/trung-bay/anh-032-l.jpg",
  "./assets/trung-bay/anh-033-l.jpg",
  "./assets/trung-bay/anh-034-l.jpg",
  "./assets/trung-bay/anh-035-l.jpg",
  "./assets/trung-bay/anh-036-l.jpg",
  "./assets/trung-bay/anh-037-l.jpg",
  "./assets/trung-bay/anh-038-l.jpg",
  "./assets/trung-bay/anh-039-l.jpg",
  "./assets/trung-bay/anh-040-l.jpg",
  "./assets/trung-bay/anh-041-l.jpg",
  "./assets/trung-bay/anh-042-l.jpg",
  "./assets/trung-bay/anh-043-l.jpg",
  "./assets/trung-bay/anh-044-l.jpg",
  "./assets/trung-bay/anh-045-l.jpg",
  "./assets/trung-bay/anh-046-l.jpg",
  "./assets/trung-bay/anh-047-l.jpg",
  "./assets/trung-bay/anh-048-l.jpg",
  "./assets/trung-bay/anh-049-l.jpg",
  "./assets/trung-bay/anh-050-l.jpg",
  "./assets/trung-bay/anh-051-l.jpg",
  "./assets/trung-bay/anh-052-l.jpg",
  "./assets/trung-bay/anh-053-l.jpg",
  "./assets/trung-bay/anh-054-l.jpg",
  "./assets/trung-bay/anh-055-l.jpg",
  "./assets/trung-bay/anh-056-l.jpg",
  "./assets/trung-bay/anh-057-l.jpg",
  "./assets/trung-bay/anh-058-l.jpg",
  "./assets/trung-bay/anh-059-l.jpg",
  "./assets/trung-bay/anh-060-l.jpg",
  "./assets/trung-bay/anh-061-l.jpg",
  "./assets/trung-bay/anh-062-l.jpg",
  "./assets/trung-bay/anh-063-l.jpg",
  "./assets/trung-bay/anh-064-l.jpg",
  "./assets/trung-bay/anh-065-l.jpg",
  "./assets/trung-bay/anh-066-l.jpg",
  "./assets/trung-bay/anh-067-l.jpg",
  "./assets/trung-bay/anh-068-l.jpg",
  "./assets/trung-bay/anh-069-l.jpg",
  "./assets/trung-bay/anh-070-l.jpg",
  "./assets/trung-bay/anh-071-l.jpg",
  "./assets/trung-bay/anh-072-l.jpg",
  "./assets/trung-bay/anh-073-l.jpg",
  "./assets/trung-bay/anh-074-l.jpg",
  "./assets/trung-bay/anh-075-l.jpg",
  "./assets/trung-bay/anh-076-l.jpg",
  "./assets/trung-bay/anh-077-l.jpg",
  "./assets/trung-bay/anh-078-l.jpg",
  "./assets/trung-bay/anh-079-l.jpg",
  "./assets/trung-bay/anh-080-l.jpg"
];
var CORE_FILES = [
  /* Trang chủ lưu ở CẢ hai địa chỉ: thư mục gốc "./" (địa chỉ máy chủ
     thật sự phục vụ) và "./index.html". Có máy chủ chỉ phục vụ một
     trong hai; bản nào lấy được sẽ được dùng khi mất mạng. */
  "./",
  "./index.html",
  /* v104 — manifest + biểu tượng cài app lên màn hình chính (PWA):
     precache cùng phần lõi để điện thoại cài được app và mở toàn
     màn hình như ứng dụng thật. */
  "./assets/manifest.webmanifest",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/dulieu.js",
  "./assets/dulieu-thay.js",
  /* Thư viện 3D của bản đồ địa danh — đóng gói ngay trong app thay cho
     CDN cdnjs trước đây (CDN không lọt qua được bộ nhớ đệm: mất mạng là
     bản đồ 3D địa danh không vẽ được). */
  "./assets/three.min.js",
  "./sw.js",
  /* Bản đồ 3D địa hình thật (tab "Các xã, phường tỉnh Lào Cai") — file tự
     chứa đủ dữ liệu, precache để mở tab này được cả khi không có mạng. */
  "./assets/ban-do-3d-xa-phuong.html",
  /* Bản đồ 3D phân bố dân tộc (tab "Bản đồ dân tộc 3D") — file tự chứa
     toàn bộ (Three.js + địa hình SRTM + 99 xã inline), precache để mở
     tab được cả khi không có mạng như bản đồ địa hình. */
  "./assets/ban-do-dan-toc-3d.html",
  "./assets/bando-hanhchinh-2025.jpg",
  "./assets/bando-ttxvn-2025.jpg",
  "./assets/ban-do-yen-bai-cu.webp",
  "./assets/ban-do-lao-cai-cu.webp",
  "./assets/anh-ve/thanh-nien-thai-khoi-ranh.webp",
  "./assets/anh-ve/canh-thai-guong.webp",
  "./assets/anh-ve/canh-thai-ruong.webp",
  "./assets/anh-ve/canh-thai-com.webp",
  "./assets/anh-ve/canh-thai-nhasan.webp",
  "./assets/anh-ve/canh-thai-cui.webp",
  "./assets/anh-ve/canh-thai-xoe.webp",
  "./assets/anh-ve/canh-hmong-ruong.webp",
  "./assets/anh-ve/canh-hmong-may.webp",
  "./assets/anh-ve/canh-hmong-cho.webp",
  "./assets/anh-ve/canh-hmong-sap.webp",
  "./assets/anh-ve/canh-hmong-khen.webp",
  "./assets/anh-ve/canh-hmong-gautao.webp",
  "./assets/anh-ve/canh-dao-theu.webp",
  "./assets/anh-ve/canh-dao-bac.webp",
  "./assets/anh-ve/canh-dao-giay.webp",
  "./assets/anh-ve/canh-dao-beplua.webp",
  /* v87 — bộ tranh RIÊNG cho mục "Một ngày cùng các dân tộc": tranh thẻ
     dân tộc (the-*), tranh kết ngày (ket-*), tranh cận cảnh từng điểm
     khám phá (pop-*) và 2 tranh nền cảnh rẽ nhánh (canh-thai-ranh,
     canh-dao-muikim) — để mỗi thẻ/bước một ảnh riêng, không lặp lại. */
  "./assets/anh-ve/the-thai.webp",
  "./assets/anh-ve/the-hmong.webp",
  "./assets/anh-ve/the-dao.webp",
  "./assets/anh-ve/ket-thai.webp",
  "./assets/anh-ve/ket-hmong.webp",
  "./assets/anh-ve/ket-dao.webp",
  "./assets/anh-ve/canh-thai-ranh.webp",
  "./assets/anh-ve/canh-dao-muikim.webp",
  /* v88 — 7 tranh nền cảnh RIÊNG thay cho các file pop-* từng dùng chung
     giữa tranh nền cảnh và popup điểm khám phá (boruong, pidet,
     khungcui, nuong, thangco, vayao, khanvan). */
  "./assets/anh-ve/canh-thai-boruong.webp",
  "./assets/anh-ve/canh-thai-pidet.webp",
  "./assets/anh-ve/canh-thai-khungcui.webp",
  "./assets/anh-ve/canh-hmong-nuong.webp",
  "./assets/anh-ve/canh-hmong-thangco.webp",
  "./assets/anh-ve/canh-hmong-vayao.webp",
  "./assets/anh-ve/canh-dao-khanvan.webp",
  "./assets/anh-ve/pop-thai-guong.webp",
  "./assets/anh-ve/pop-thai-suoi.webp",
  "./assets/anh-ve/pop-thai-lua.webp",
  "./assets/anh-ve/pop-thai-nha.webp",
  "./assets/anh-ve/pop-thai-chao.webp",
  "./assets/anh-ve/pop-thai-coi.webp",
  "./assets/anh-ve/pop-thai-xoi.webp",
  "./assets/anh-ve/pop-thai-pi.webp",
  "./assets/anh-ve/pop-thai-cui.webp",
  "./assets/anh-ve/pop-thai-tho.webp",
  "./assets/anh-ve/pop-thai-bep.webp",
  "./assets/anh-ve/pop-thai-khan.webp",
  "./assets/anh-ve/pop-thai-trong.webp",
  "./assets/anh-ve/pop-hmong-ruong.webp",
  "./assets/anh-ve/pop-hmong-gui.webp",
  "./assets/anh-ve/pop-hmong-may.webp",
  "./assets/anh-ve/pop-hmong-suoi.webp",
  "./assets/anh-ve/pop-hmong-thangco.webp",
  "./assets/anh-ve/pop-hmong-vay.webp",
  "./assets/anh-ve/pop-hmong-saphang.webp",
  "./assets/anh-ve/pop-hmong-bep.webp",
  "./assets/anh-ve/pop-hmong-sap.webp",
  "./assets/anh-ve/pop-hmong-cham.webp",
  "./assets/anh-ve/pop-hmong-khen.webp",
  "./assets/anh-ve/pop-hmong-neu.webp",
  "./assets/anh-ve/pop-hmong-doi.webp",
  "./assets/anh-ve/pop-dao-kim.webp",
  "./assets/anh-ve/pop-dao-khanvan.webp",
  "./assets/anh-ve/pop-dao-an.webp",
  "./assets/anh-ve/pop-dao-thodao.webp",
  "./assets/anh-ve/pop-dao-vongbac.webp",
  "./assets/anh-ve/pop-dao-cucbac.webp",
  "./assets/anh-ve/pop-dao-sapbac.webp",
  "./assets/anh-ve/pop-dao-vocay.webp",
  "./assets/anh-ve/pop-dao-giay.webp",
  "./assets/anh-ve/pop-dao-chu.webp",
  "./assets/anh-ve/pop-dao-chu2.webp",
  "./assets/anh-ve/pop-dao-bep.webp",
  "./assets/anh-ve/pop-dao-tranh.webp",
  "./assets/anh-that/dt-bo-y.webp",
  "./assets/anh-that/dt-dao-do.webp",
  "./assets/anh-that/dt-giay.webp",
  "./assets/anh-that/dt-ha-nhi.webp",
  "./assets/anh-that/dt-hmong.webp",
  "./assets/anh-that/dt-kinh.webp",
  "./assets/anh-that/dt-la-chi.webp",
  "./assets/anh-that/dt-muong.webp",
  "./assets/anh-that/dt-nung.webp",
  "./assets/anh-that/dt-phu-la.webp",
  "./assets/anh-that/dt-san-chay.webp",
  "./assets/anh-that/dt-tay.webp",
  "./assets/anh-that/dt-thai.webp",
  "./assets/anh-that/g-an.webp",
  "./assets/anh-that/g-bep.webp",
  "./assets/anh-that/g-capsac.webp",
  "./assets/anh-that/g-cham.webp",
  "./assets/anh-that/g-chao.webp",
  "./assets/anh-that/g-chu.webp",
  "./assets/anh-that/g-chu2.webp",
  "./assets/anh-that/g-coi.webp",
  "./assets/anh-that/g-cui.webp",
  "./assets/anh-that/g-doi.webp",
  "./assets/anh-that/g-gui.webp",
  "./assets/anh-that/g-guong.webp",
  "./assets/anh-that/g-guong2.webp",
  "./assets/anh-that/g-khanvan.webp",
  "./assets/anh-that/g-khen.webp",
  "./assets/anh-that/g-kim.webp",
  "./assets/anh-that/g-lua.webp",
  "./assets/anh-that/g-may.webp",
  "./assets/anh-that/g-neu.webp",
  "./assets/anh-that/g-nha.webp",
  "./assets/anh-that/g-pi.webp",
  "./assets/anh-that/g-ruong.webp",
  "./assets/anh-that/g-sap.webp",
  "./assets/anh-that/g-sapbac.webp",
  "./assets/anh-that/g-saphang.webp",
  "./assets/anh-that/g-suoi.webp",
  "./assets/anh-that/g-thangco.webp",
  "./assets/anh-that/g-thangco2.webp",
  "./assets/anh-that/g-tho.webp",
  "./assets/anh-that/g-tranh.webp",
  "./assets/anh-that/g-trong.webp",
  "./assets/anh-that/g-vocay.webp",
  "./assets/anh-that/g-vongbac.webp",
  "./assets/anh-that/g-xoi.webp",
  "./assets/anh-that/hero.webp",
  "./assets/anh-that/nhen-ruong-xanh.webp",
  "./assets/anh-that/ss-giay-hoi.webp",
  "./assets/anh-that/ss-hanhi-nha.webp",
  "./assets/anh-that/ss-kinh-tp.webp",
  "./assets/anh-that/ss-muong-chieng.webp",
  "./assets/anh-that/ss-nung-nha.webp",
  "./assets/anh-that/ss-sanchay-hoi.webp",
  "./assets/anh-that/ss-tay-hoi.webp",
  "./assets/anh-that/ss-tay-nha.webp",
  "./assets/anh-that/ss-tay-then.webp"
];

/* Ghi cache an toàn tuyệt đối: Cache.put với URL lạ scheme (data:/blob:)
   hoặc phản hồi lạ sẽ ném TypeError "Request scheme ... is unsupported"
   — khi thì ném đồng bộ, khi thì trả promise bị từ chối lọt ra console.
   Mọi đường ghi kho đều đi qua hàm này để lỗi ghi kho KHÔNG bao giờ làm
   hỏng đường nạp trang/game hay hiện thành lỗi đỏ trong console. */
function safePut(cache, req, res) {
  try {
    var p = cache.put(req, res);
    if (p && p.catch) return p.catch(function () {});
    return Promise.resolve();
  } catch (e) { return Promise.resolve(); }
}

/* Nạp một file vào cache: thử cache.add trước; nếu add lỗi (vd máy chủ
   trả chuyển hướng cho index.html khiến add từ chối) thì lùi sang
   fetch + put — fetch đi theo đường duyệt thường nên nhận được phản hồi
   cuối cùng và put lưu được vào đúng khóa URL cần dùng lúc mất mạng. */
function addOne(cache, f) {
  return cache.add(f).catch(function () {
    return fetch(f).then(function (res) {
      if (res && (res.ok || res.type === "opaque")) {
        return safePut(cache, f, res);
      }
      return Promise.resolve();
    }).catch(function () { return Promise.resolve(); });
  });
}

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_VERSION).then(function (cache) {
      /* Nạp TỪNG file một: file nào lỗi (mạng chập chờn, file chưa chép lên)
         chỉ bỏ qua đúng file đó. Cách cũ dùng addAll — một file lỗi là hủy
         TOÀN BỘ danh sách, bộ nhớ mới trống trơn trong khi bản cũ đã bị xóa
         ở bước activate, khiến app (nhất là file bản đồ xã/phường) không
         mở được sau khi cập nhật. */
      return Promise.all(CORE_FILES.map(function (f) {
        return addOne(cache, f);
      })).then(function () {
        /* v90: ÂM THANH nạp NGAY sau phần lõi, TRƯỚC game. Thứ tự v76–v89
           (lõi → game → nhạc) khiến một lượt cài bị ngắt giữa chừng trên
           máy yếu/mạng yếu có thể kích hoạt xong xuôi mà vẫn thiếu đúng
           các file nhạc lớn (5 bản Khắp Thái của hồ sơ người Thái, bản
           lớn nhất hơn 10 MB) — trong lớp không có mạng là bấm nghe
           không ra tiếng dù app báo đã cài xong. Nay nhạc được lưu trong
           những giây đầu của lượt cài; game nạp sau nhưng vẫn có cơ chế
           tự chữa riêng ở tầng fetch (stale-while-revalidate + trang
           báo lỗi đọc được), và cuối lượt cài có bước kiểm chứng lại
           cả phần lõi lẫn file nhạc như ghi chú ở cuối hàm này. */
        return Promise.all(AUDIO_FILES.map(function (f) {
          return addOne(cache, f);
        }));
      }).then(function () {
        /* v104: sau phần lõi + nhạc chỉ precache thêm ẢNH NHỎ phòng
           trưng bày (bản lưới -n.webp, nhẹ). GAME, VIDEO và ẢNH LỚN
           trưng bày KHÔNG nạp ở lượt cài nữa — chuyển sang tải lười
           qua tầng fetch khi người dùng mở đúng mục (xem ghi chú ở
           đầu file và ở từng danh sách). */
        return Promise.all(GALLERY_FILES.map(function (f) {
          return addOne(cache, f);
        }));
      }).then(function () {
        /* v85 — KIỂM CHỨNG LẠI PHẦN LÕI trước khi kết thúc cài đặt.
           addOne nuốt mọi lỗi: một lượt cài chập chờn có thể lặng lẽ thiếu
           đúng file lõi (../index.html, ./dulieu.js, ./dulieu-thay.js) trong
           khi bộ nhớ cũ đã bị xóa ở bước activate — app mở lên nhưng có mục
           hỏng (đợt này là mục So sánh: ô chọn còn đó mà không so sánh
           được, cùng một gốc lỗi với game ở v78 và bản đồ ở v40 nhưng lần
           này rơi vào file lõi). Nay sau khi nạp xong mọi danh sách, rà lại
           TỪNG file lõi: file nào chưa có trong cache thì tải lại ngay một
           lần nữa, để bản cài mới không bao giờ thiếu phần lõi.
           v90 — kiểm chứng mở rộng sang CẢ FILE NHẠC (AUDIO_FILES): cùng
           một gốc lỗi đã rơi vào 5 bản Khắp Thái của hồ sơ người Thái —
           file lớn, lượt cài chập chờn lặng lẽ bỏ qua, đến giờ học không
           có mạng thì bấm nghe không ra tiếng.
           v96 từng mở rộng kiểm chứng sang cả VIDEO; v104 bỏ video
           khỏi vòng kiểm chứng này vì video đã chuyển sang tải lười
           (xem ghi chú đầu file) — vòng rà chỉ còn phần lõi + nhạc,
           đúng phạm vi precache của lượt cài. */
        return Promise.all(CORE_FILES.concat(AUDIO_FILES).map(function (f) {
          return cache.match(f, { ignoreSearch: true }).then(function (hit) {
            if (hit) return null;
            return addOne(cache, f);
          });
        }));
      });
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE_VERSION) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  var path = "";
  try { path = new URL(event.request.url).pathname; } catch (e) {}
  /* File bản đồ địa hình trong iframe — xử lý RIÊNG, tách hẳn khỏi đường
     dự phòng của trang chính (xem ghi chú ở MAP_ERR_HTML): có cache dùng
     cache; chưa có thì tải mạng và lưu lại cho lần sau; cả hai đều hỏng
     thì trả trang báo lỗi HTML rõ ràng ngay trong khung. */
  if (path.slice(-24) === "ban-do-3d-xa-phuong.html" || path.slice(-22) === "ban-do-dan-toc-3d.html") {
    event.respondWith(
      caches.match(event.request, { ignoreSearch: true }).then(function (cached) {
        if (cached) return cached;
        return fetch(event.request).then(function (res) {
          if (res && res.ok) {
            var copy = res.clone();
            caches.open(CACHE_VERSION).then(function (cache) {
              safePut(cache, event.request, copy);
            });
          }
          return res;
        }).catch(function () {
          return new Response(MAP_ERR_HTML, {
            status: 200,
            headers: { "Content-Type": "text/html; charset=utf-8" }
          });
        });
      })
    );
    return;
  }
  /* File của BỐN GAME trong iframe — xử lý RIÊNG như bản đồ: có cache thì
     dùng ngay NHƯNG đồng thời tải bản mới ở nền để tự chữa một bản lưu
     lỗi/dở dang từ lượt cài trước (stale-while-revalidate); chưa có cache
     thì tải mạng và lưu lại; cả hai đều hỏng thì trang HTML của game nhận
     GAME_ERR_HTML đọc được thay vì phản hồi 504 rỗng (xem ghi chú ở
     GAME_ERR_HTML — phản hồi rỗng chính là đường biến thành màn hình
     "Chưa tải được game" không thoát được trên máy người dùng). */
  if (path.indexOf("/game-ky-thu/") >= 0 || path.indexOf("/game-xoe-thai/") >= 0 ||
      path.indexOf("/game-huong-com/") >= 0 || path.indexOf("/game-sac-mau/") >= 0) {
    var isGameHtml = path.slice(-11) === "/index.html" || path.slice(-1) === "/";
    /* Tải bản mới từ mạng và lưu đè vào cache; trả về chính phản hồi mạng
       (hoặc null nếu mạng hỏng). Dùng cho cả hai việc: làm mới ở nền khi
       đã có cache, và là nguồn chính khi chưa có cache. */
    function fetchGameFresh() {
      return fetch(event.request).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE_VERSION).then(function (cache) {
            safePut(cache, event.request, copy);
          });
        }
        return res;
      }).catch(function () { return null; });
    }
    event.respondWith(
      caches.match(event.request, { ignoreSearch: true }).then(function (cached) {
        if (cached) {
          event.waitUntil(fetchGameFresh());
          return cached;
        }
        return fetchGameFresh().then(function (res) {
          if (res) return res;
          if (isGameHtml) {
            return new Response(GAME_ERR_HTML, {
              status: 200,
              headers: { "Content-Type": "text/html; charset=utf-8" }
            });
          }
          return new Response("", { status: 504, statusText: "offline" });
        });
      })
    );
    return;
  }
  /* v90 — Cờ "lc-nocache=1" do chính app gắn khi phát nhạc bị lỗi (xem
     toggleAudio trong index.html): bỏ qua bản đã lưu trên máy, tải bản
     tươi từ máy chủ và LƯU ĐÈ vào đúng địa chỉ sạch (không kèm cờ), để
     một bản lưu thiếu/hỏng từ lượt cài chập chờn trước đó tự được chữa
     ngay trong giờ học, không phải chờ cập nhật app. Mạng hỏng thì lùi
     về bản lưu như thường. */
  var reqUrl = null;
  try { reqUrl = new URL(event.request.url); } catch (e) {}
  if (reqUrl && reqUrl.searchParams.get("lc-nocache") === "1") {
    reqUrl.searchParams.delete("lc-nocache");
    var cleanUrl = reqUrl.toString();
    event.respondWith(
      fetch(cleanUrl).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE_VERSION).then(function (cache) {
            safePut(cache, cleanUrl, copy);
          });
        }
        return res;
      }).catch(function () {
        return caches.match(cleanUrl, { ignoreSearch: true }).then(function (m) {
          return m || new Response("", { status: 504, statusText: "offline" });
        });
      })
    );
    return;
  }
  /* v114 — tải lại khi tắt mạng: trả ngay từ cache của ĐÚNG bản hiện
     tại (không quét mọi ngăn cache cũ, không chờ mạng). Máy đã mở v113
     cập nhật lên v114: ngăn cache mới đã precache đủ phần lõi lúc cài,
     ngăn cũ bị xóa ở bước activate, tiến độ/hộ chiếu trong localStorage
     không bị đụng tới. */
  event.respondWith(
    caches.open(CACHE_VERSION).then(function (cache) {
      return cache.match(event.request, { ignoreSearch: true });
    }).then(function (cached) {
      if (cached) return cached;
      return fetch(event.request).then(function (res) {
        /* Chỉ cache phản hồi thành công: cache nhầm một phản hồi lỗi
           (vd 404 trong lúc file âm thanh chưa được chép lên) sẽ khiến
           cache-first trả lỗi đó mãi mãi dù file thật đã có. */
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE_VERSION).then(function (cache) {
            safePut(cache, event.request, copy);
          });
        }
        return res;
      }).catch(function () {
        /* Chỉ điều hướng trang chính mới được trả về index.html khi mất
           mạng. Trước đây MỌI yêu cầu lỗi đều nhận index.html — kể cả file
           bản đồ trong iframe: iframe sẽ nạp nhầm trang app vào khung bản
           đồ thay vì báo lỗi/nạp lại đúng file. Kèm chốt chặn cuối: nếu
           ngay cả index.html cũng không khớp được trong cache thì trả
           phản hồi 504 tường minh, không bao giờ để respondWith nhận
           undefined (trình duyệt sẽ biến nó thành khung trắng câm). */
        if (event.request.mode === "navigate") {
          return caches.match("./", { ignoreSearch: true }).then(function (m) {
            if (m) return m;
            return caches.match("./index.html", { ignoreSearch: true }).then(function (m2) {
              return m2 || new Response("", { status: 504, statusText: "offline" });
            });
          });
        }
        return new Response("", { status: 504, statusText: "offline" });
      });
    })
  );
});
