// Mốc thời gian giao thừa / Mùng 1 Tết Đinh Mùi 2027 (múi giờ +07:00) dùng cho đồng hồ đếm ngược
export const TET_2027_TARGET_ISO = "2027-02-06T00:00:00+07:00";

// Tạo đường dẫn ảnh trong thư mục public tương thích với cấu hình base của Vite
const pub = (file) => `${import.meta.env.BASE_URL}${file}`;

// Ảnh đại diện mặc định của người dùng hiện tại
export const DEFAULT_USER_AVATAR = pub("610665782_122255340938086111_2945126728879689093_n.jpg");

// Ánh xạ tên tác giả sang ảnh đại diện tương ứng
export const AVATAR_BY_AUTHOR = {
  "Nguyễn Minh Anh": pub("610929226_122255341256086111_8435338924820687205_n.jpg"),
  "Trần Quốc Bảo": pub("606337496_122255341178086111_545563486725544102_n.jpg"),
  "Phạm Thu Hà": pub("606401328_122255341400086111_5781302640513263462_n.jpg"),
  "Lê Hoài Nam": pub("608637299_122255341232086111_6255269824457182022_n.jpg"),
  "Võ Gia Huy": pub("607964254_122255341394086111_5166569267164334409_n.jpg"),
  "Đặng Khánh Linh": pub("606071507_122255341322086111_6790687496188617922_n.jpg"),
  "Hoàng Đức Thịnh": pub("607697362_122255340794086111_5606773083270996214_n.jpg"),
  "Bùi Ngọc Diệp": pub("605748259_122255340500086111_5441352787166368360_n.jpg"),
};

// Danh sách chủ đề lọc và phân loại bài viết trên bảng tin
export const CATEGORIES = [
  { id: "all", label: "Tất cả bảng tin", icon: "🏮" },
  { id: "moments", label: "Khoảnh khắc Tết", icon: "✨" },
  { id: "food", label: "Mâm cỗ & Bánh chưng", icon: "🥟" },
  { id: "wishes", label: "Lời chúc Đinh Mùi", icon: "🧧" },
  { id: "travel", label: "Du xuân & Check-in", icon: "🌸" },
  { id: "fun", label: "Góc Hài Tết", icon: "🎭" },
];

// Danh sách tâm trạng Xuân gắn kèm khi đăng bài
export const MOODS = [
  { id: "lantern", emoji: "🏮", label: "Đón Xuân" },
  { id: "mai", emoji: "🌼", label: "Hoa Mai Vàng" },
  { id: "dao", emoji: "🌸", label: "Hoa Đào Thắm" },
  { id: "lixi", emoji: "🧧", label: "Phát Lộc" },
  { id: "banhchung", emoji: "🥟", label: "Sum Vầy" },
  { id: "firework", emoji: "🎆", label: "Rực Rỡ" },
  { id: "goat", emoji: "🐐", label: "Đinh Mùi 2027" },
];

// Các mẫu nền thiệp áp dụng cho khung hiển thị bài viết
export const CARD_THEMES = [
  { id: "classic", label: "Giấy Trắng Thanh Nhã" },
  { id: "crimson", label: "Thiệp Đỏ Son" },
  { id: "gold", label: "Giấy Dó Vàng Mai" },
];

// Danh sách tranh minh họa Tết (SVG) có thể đính kèm vào bài viết
export const ILLUSTRATION_PRESETS = [
  { id: "none", label: "Không kèm tranh" },
  { id: "flower-market", label: "Chợ Hoa Xuân 2027" },
  { id: "banh-chung", label: "Nồi Bánh Chưng Đêm" },
  { id: "fireworks", label: "Pháo Hoa Giao Thừa" },
  { id: "calligraphy", label: "Ông Đồ Cho Chữ" },
  { id: "fruit-tray", label: "Mâm Ngũ Quả Cát Tường" },
];

// Các hashtag nổi bật hiển thị ở thanh bên trái để lọc nhanh bài viết
export const TRENDING_HASHTAGS = [
  "#TetDinhMui2027",
  "#29ChapVeNha",
  "#DonGiaoThua",
  "#GoiBanhChung",
  "#LiXiOnline",
  "#ChoHoaNguyenHue",
  "#ChucTet2027",
];

// Các mốc ngày quan trọng dịp Tết Đinh Mùi 2027 hiển thị ở trang Lì Xì & Quẻ
export const TET_MILESTONES_2027 = [
  {
    lunar: "23 Tháng Chạp",
    solar: "30/01/2027 (Thứ 7)",
    title: "Tiễn Ông Công Ông Táo",
    desc: "Sửa soạn mâm cơm cúng Táo Quân, dọn dẹp nhà cửa đón năm mới.",
  },
  {
    lunar: "29 Tháng Chạp",
    solar: "05/02/2027 (Thứ 6)",
    title: "Đêm Giao Thừa Bính Ngọ → Đinh Mùi",
    desc: "Năm Bính Ngọ tháng Chạp thiếu (29 ngày), cả nhà quây quần đón thời khắc chuyển giao.",
  },
  {
    lunar: "Mùng 1 Tết",
    solar: "06/02/2027 (Thứ 7)",
    title: "Khai Xuân Đinh Mùi 2027",
    desc: "Chúc Tết ông bà cha mẹ, trao bao lì xì đỏ thắm, hái lộc đầu năm.",
  },
  {
    lunar: "Mùng 2 – Mùng 3",
    solar: "07–08/02/2027",
    title: "Tết Mẹ – Tết Thầy & Du Xuân",
    desc: "Thăm họ hàng ngoại, tri ân thầy cô, dạo phố hoa rực rỡ sắc xuân.",
  },
  {
    lunar: "Mùng 10 Tháng Giêng",
    solar: "15/02/2027 (Thứ 2)",
    title: "Ngày Vía Thần Tài",
    desc: "Khai trương hồng phát, cầu chúc một năm Đinh Mùi tài lộc viên mãn.",
  },
];

// Dữ liệu mẫu cho thanh Khoảnh khắc Xuân (Stories)
export const STORIES = [
  {
    id: "st1",
    author: "Nguyễn Minh Anh",
    avatarText: "MA",
    avatarBg: "#B91C1C",
    avatarImage: AVATAR_BY_AUTHOR["Nguyễn Minh Anh"],
    location: "TP. Hồ Chí Minh",
    title: "Chợ hoa Bến Bình Đông",
    time: "18 phút trước",
    illustration: "flower-market",
    caption: "Ghe hoa mai vàng vừa cập bến sáng nay, không khí Tết 2027 rộn ràng lắm rồi bà con ơi! 🌼",
    accent: "#D97706",
  },
  {
    id: "st2",
    author: "Trần Quốc Bảo",
    avatarText: "QB",
    avatarBg: "#991B1B",
    avatarImage: AVATAR_BY_AUTHOR["Trần Quốc Bảo"],
    location: "Hà Nội",
    title: "Phố Ông Đồ Văn Miếu",
    time: "1 giờ trước",
    illustration: "calligraphy",
    caption: "Xin chữ 'An Khang' và 'Cát Tường' cho năm Đinh Mùi 2027. Mùi mực tàu thơm nức cả góc phố!",
    accent: "#B91C1C",
  },
  {
    id: "st3",
    author: "Phạm Thu Hà",
    avatarText: "TH",
    avatarBg: "#15803D",
    avatarImage: AVATAR_BY_AUTHOR["Phạm Thu Hà"],
    location: "Hội An",
    title: "Đêm đèn lồng phố cổ",
    time: "2 giờ trước",
    illustration: "fireworks",
    caption: "Đèn lồng đỏ giăng kín sông Hoài, hẹn nhau đếm ngược Giao thừa 05/02/2027 nhé! 🏮",
    accent: "#9E1B1E",
  },
  {
    id: "st4",
    author: "Lê Hoài Nam",
    avatarText: "HN",
    avatarBg: "#B45309",
    avatarImage: AVATAR_BY_AUTHOR["Lê Hoài Nam"],
    location: "Huế",
    title: "Chuẩn bị lá dong",
    time: "4 giờ trước",
    illustration: "banh-chung",
    caption: "Mẹ đã rửa sạch 2 bó lá dong xanh mướt, tối nay nhà mình dựng bếp nấu bánh chưng sớm 🥟",
    accent: "#15803D",
  },
  {
    id: "st5",
    author: "Võ Gia Huy",
    avatarText: "GH",
    avatarBg: "#7C2D12",
    avatarImage: AVATAR_BY_AUTHOR["Võ Gia Huy"],
    location: "Đà Nẵng",
    title: "Mâm ngũ quả miền Trung",
    time: "5 giờ trước",
    illustration: "fruit-tray",
    caption: "Năm nay bày thêm cặp dưa hấu khắc chữ Đinh Mùi 2027 cho rực rỡ bàn thờ gia tiên.",
    accent: "#C81D25",
  },
];

// Danh sách bài viết mẫu khởi tạo bảng tin khi chưa có dữ liệu trong localStorage
export const INITIAL_POSTS = [
  {
    id: 101,
    author: "Nguyễn Minh Anh",
    handle: "@minhanh.xuan",
    avatarText: "MA",
    avatarBg: "#B91C1C",
    avatarImage: AVATAR_BY_AUTHOR["Nguyễn Minh Anh"],
    location: "Quận 1, TP.HCM",
    time: "15 phút trước",
    createdAt: Date.now() - 15 * 60 * 1000,
    category: "travel",
    mood: "🌼 Hoa Mai Vàng",
    cardTheme: "classic",
    illustration: "flower-market",
    content:
      "Sáng nay dạo một vòng xem công tác chuẩn bị Đường hoa Nguyễn Huệ đón xuân Đinh Mùi 2027. Nhìn những chậu mai vàng chớm nụ mà lòng nôn nao khó tả, chỉ muốn mua ngay vé về quê ăn Tết cùng ba mẹ! #TetDinhMui2027 #ChoHoaNguyenHue",
    reactions: { heart: 48, lixi: 12, flower: 23, clap: 9 },
    userReaction: null,
    lixiReceived: 88000,
    bookmarked: false,
    comments: [
      {
        id: "c1",
        author: "Phạm Thu Hà",
        avatarText: "TH",
        avatarImage: AVATAR_BY_AUTHOR["Phạm Thu Hà"],
        time: "10 phút trước",
        text: "Đẹp quá Minh Anh ơi! Năm nay Đinh Mùi hứa hẹn đường hoa hoành tráng lắm 🌸",
      },
      {
        id: "c2",
        author: "Võ Gia Huy",
        avatarText: "GH",
        avatarImage: AVATAR_BY_AUTHOR["Võ Gia Huy"],
        time: "5 phút trước",
        text: "Nhớ chụp thêm nhiều góc linh vật năm Dê gửi anh em ngắm với nha!",
      },
    ],
  },
  {
    id: 102,
    author: "Trần Quốc Bảo",
    handle: "@quocbao.hn",
    avatarText: "QB",
    avatarBg: "#991B1B",
    avatarImage: AVATAR_BY_AUTHOR["Trần Quốc Bảo"],
    location: "Hoàn Kiếm, Hà Nội",
    time: "42 phút trước",
    createdAt: Date.now() - 42 * 60 * 1000,
    category: "wishes",
    mood: "🐐 Đinh Mùi 2027",
    cardTheme: "crimson",
    illustration: "none",
    content:
      "Gửi sớm một chiếc thiệp đỏ chúc cả cộng đồng Letters Social năm Đinh Mùi 2027: Công việc hanh thông như nước chảy, gia đạo bình an như trúc xanh, túi tiền rủng rỉnh suốt bốn mùa xuân hạ thu đông! #ChucTet2027 #TetDinhMui2027",
    reactions: { heart: 86, lixi: 34, flower: 41, clap: 19 },
    userReaction: "heart",
    lixiReceived: 202700,
    bookmarked: true,
    comments: [
      {
        id: "c3",
        author: "Lê Hoài Nam",
        avatarText: "HN",
        avatarImage: AVATAR_BY_AUTHOR["Lê Hoài Nam"],
        time: "28 phút trước",
        text: "Xin vía câu chúc này! Chúc Bảo năm mới vạn sự cát tường 🧧",
      },
    ],
  },
  {
    id: 103,
    author: "Lê Hoài Nam",
    handle: "@hoainam.kitchen",
    avatarText: "HN",
    avatarBg: "#15803D",
    avatarImage: AVATAR_BY_AUTHOR["Lê Hoài Nam"],
    location: "TP. Huế",
    time: "2 giờ trước",
    createdAt: Date.now() - 120 * 60 * 1000,
    category: "food",
    mood: "🥟 Sum Vầy",
    cardTheme: "classic",
    illustration: "banh-chung",
    content:
      "Năm Bính Ngọ 2026 tháng Chạp chỉ có 29 ngày, nghĩa là tối 29 Chạp (05/02/2027) đã là Giao Thừa rồi mọi người nhớ canh lịch nha! Nhà mình lên kế hoạch 26 Chạp nổi lửa luộc nồi bánh chưng đậu xanh thịt mỡ, ai ghé Huế nhớ vào làm chén trà nóng. #GoiBanhChung #29ChapVeNha",
    reactions: { heart: 64, lixi: 9, flower: 18, clap: 27 },
    userReaction: null,
    lixiReceived: 68000,
    bookmarked: false,
    comments: [
      {
        id: "c4",
        author: "Nguyễn Minh Anh",
        avatarText: "MA",
        avatarImage: AVATAR_BY_AUTHOR["Nguyễn Minh Anh"],
        time: "1 giờ trước",
        text: "Cảm ơn Nam nhắc lịch, suýt nữa mình tưởng có 30 Tết 😅",
      },
    ],
  },
  {
    id: 104,
    author: "Phạm Thu Hà",
    handle: "@thuha.art",
    avatarText: "TH",
    avatarBg: "#B45309",
    avatarImage: AVATAR_BY_AUTHOR["Phạm Thu Hà"],
    location: "Hội An, Quảng Nam",
    time: "4 giờ trước",
    createdAt: Date.now() - 240 * 60 * 1000,
    category: "moments",
    mood: "🏮 Đón Xuân",
    cardTheme: "gold",
    illustration: "calligraphy",
    content:
      "Vừa tự tay viết cặp câu đối giấy đỏ chuẩn bị treo cửa đón năm mới:\n'Xuân sang Đinh Mùi khai tân vận\nPhúc đến gia đình vạn sự an'\nMọi người thấy nét chữ năm nay có lên tay không ạ? #TetDinhMui2027 #ChucTet2027",
    reactions: { heart: 52, lixi: 15, flower: 30, clap: 22 },
    userReaction: null,
    lixiReceived: 168000,
    bookmarked: false,
    comments: [],
  },
  {
    id: 105,
    author: "Võ Gia Huy",
    handle: "@giahuy.dev",
    avatarText: "GH",
    avatarBg: "#7C2D12",
    avatarImage: AVATAR_BY_AUTHOR["Võ Gia Huy"],
    location: "Đà Nẵng",
    time: "6 giờ trước",
    createdAt: Date.now() - 360 * 60 * 1000,
    category: "fun",
    mood: "🧧 Phát Lộc",
    cardTheme: "classic",
    illustration: "none",
    featured: true,
    content:
      "Checklist chuẩn bị Tết 2027 của dân lập trình: [x] Dọn bug trước khi dọn nhà, [x] Fix hết warning trước 23 Chạp, [ ] Chuẩn bị sẵn câu trả lời lịch sự khi họ hàng hỏi 'Lương tháng nhiêu rồi cháu?' & 'Bao giờ lấy vợ?' 🤣 #TetDinhMui2027 #LiXiOnline",
    reactions: { heart: 112, lixi: 45, flower: 14, clap: 67 },
    userReaction: null,
    lixiReceived: 268000,
    bookmarked: false,
    comments: [
      {
        id: "c5",
        author: "Trần Quốc Bảo",
        avatarText: "QB",
        avatarImage: AVATAR_BY_AUTHOR["Trần Quốc Bảo"],
        time: "5 giờ trước",
        text: "Câu cuối năm nào cũng là boss cuối khó nhằn nhất 😂",
      },
    ],
  },
];

// Bộ quẻ thơ đầu xuân dùng cho tính năng Gieo quẻ Đinh Mùi 2027
export const FORTUNE_SLIPS = [
  {
    id: "q1",
    level: "ĐẠI CÁT",
    title: "Quẻ Số 01 · Kim Mùi Khai Thái",
    poem: [
      "Xuân về Đinh Mùi rạng ánh dương,",
      "Hoa mai hé nhụy tỏa ngàn hương.",
      "Công danh sự nghiệp lên như diều,",
      "Gia đạo sum vầy phúc thọ trường.",
    ],
    luckyNumber: "06 · 27 · 68",
    luckyColor: "Đỏ Son & Vàng Mai",
    advice: "Năm 2027 là thời điểm vàng để khởi đầu dự án mới. Hãy mạnh dạn chia sẻ ý tưởng và kết nối bạn bè.",
  },
  {
    id: "q2",
    level: "THƯỢNG CÁT",
    title: "Quẻ Số 08 · Tài Lộc Song Hành",
    poem: [
      "Gió xuân đưa lộc tới hiên nhà,",
      "Mưa thuận gió hòa nở ngàn hoa.",
      "Tiền vào như nước nguồn vô tận,",
      "Quý nhân phù trợ bước đường xa.",
    ],
    luckyNumber: "08 · 18 · 88",
    luckyColor: "Vàng Kim & Xanh Ngọc",
    advice: "Tài chính năm Đinh Mùi khởi sắc rõ rệt. Đừng quên trích một phần lộc nhỏ trao gửi yêu thương.",
  },
  {
    id: "q3",
    level: "CÁT TƯỜNG",
    title: "Quẻ Số 16 · Tâm An Trí Sáng",
    poem: [
      "Trúc biếc vươn mình đón nắng mai,",
      "Lòng thanh thản bước chặng đường dài.",
      "Học hành thi cử đều đỗ đạt,",
      "Bình an gõ cửa suốt năm nay.",
    ],
    luckyNumber: "09 · 16 · 29",
    luckyColor: "Xanh Trúc & Trắng Sứ",
    advice: "Giữ nhịp sống cân bằng và tinh thần lạc quan sẽ giúp bạn vượt qua mọi thử thách một cách nhẹ nhàng.",
  },
  {
    id: "q4",
    level: "HANH THÔNG",
    title: "Quẻ Số 27 · Duyên Xuân Hội Ngộ",
    poem: [
      "Đào thắm khoe sắc dưới trời trong,",
      "Tình thân gắn kết ấm cõi lòng.",
      "Bạn hiền hội ngộ câu chuyện nở,",
      "Vạn sự tùy duyên ắt thành công.",
    ],
    luckyNumber: "02 · 20 · 27",
    luckyColor: "Hồng Đào & Cam Ấm",
    advice: "Những cuộc gặp gỡ đầu xuân mang lại cơ hội bất ngờ. Hãy mở lòng đón nhận những kết nối mới!",
  },
];

// Danh sách bạn bè gợi ý hiển thị ở thanh bên phải để gửi lời chúc nhanh
export const SUGGESTED_FRIENDS = [
  {
    id: "f1",
    name: "Đặng Khánh Linh",
    location: "Đà Lạt",
    avatarText: "KL",
    avatarBg: "#BE123C",
    avatarImage: AVATAR_BY_AUTHOR["Đặng Khánh Linh"],
    status: "Đang săn mai anh đào 🌸",
    sentWish: false,
  },
  {
    id: "f2",
    name: "Hoàng Đức Thịnh",
    location: "Cần Thơ",
    avatarText: "ĐT",
    avatarBg: "#047857",
    avatarImage: AVATAR_BY_AUTHOR["Hoàng Đức Thịnh"],
    status: "Chuẩn bị chợ nổi ngày Tết 🚤",
    sentWish: false,
  },
  {
    id: "f3",
    name: "Bùi Ngọc Diệp",
    location: "Hải Phòng",
    avatarText: "ND",
    avatarBg: "#B45309",
    avatarImage: AVATAR_BY_AUTHOR["Bùi Ngọc Diệp"],
    status: "Trang trí cành đào phai 🏮",
    sentWish: true,
  },
];

// Các mẫu thiết kế phông nền cho Xưởng viết thiệp Tết 2027
export const GREETING_CARD_TEMPLATES = [
  {
    id: "lacquer-red",
    name: "Sơn Mài Đỏ Son",
    bg: "linear-gradient(145deg, #881317 0%, #B91C1C 55%, #7F1D1D 100%)",
    border: "#F6C453",
    textColor: "#FFF8E7",
    accentColor: "#FCD34D",
  },
  {
    id: "apricot-gold",
    name: "Hoàng Mai Cát Tường",
    bg: "linear-gradient(145deg, #FFFBEB 0%, #FEF3C7 55%, #FDE68A 100%)",
    border: "#D97706",
    textColor: "#451A03",
    accentColor: "#B91C1C",
  },
  {
    id: "jade-spring",
    name: "Ngọc Bích Thanh Xuân",
    bg: "linear-gradient(145deg, #064E3B 0%, #047857 55%, #065F46 100%)",
    border: "#FDE68A",
    textColor: "#ECFDF5",
    accentColor: "#FCD34D",
  },
];

// Các mẫu lời chúc gợi ý nhanh khi tạo thiệp chúc Tết
export const SAMPLE_TET_WISHES = [
  {
    recipient: "Ông Bà & Cha Mẹ",
    wish: "Kính chúc Ông Bà, Ba Mẹ năm mới Đinh Mùi 2027 dồi dào sức khỏe, sống lâu trăm tuổi, gia đình mình luôn sum vầy ấm áp tiếng cười.",
  },
  {
    recipient: "Bạn Bè Thân Thiết",
    wish: "Chúc bạn năm Đinh Mùi 2027 bứt phá mọi giới hạn, tiền đầy túi, tim đầy tình, đi đâu cũng gặp quý nhân và niềm vui!",
  },
  {
    recipient: "Đồng Nghiệp & Đối Tác",
    wish: "Xuân Đinh Mùi 2027 kính chúc Quý Anh/Chị sự nghiệp thăng hoa, vạn sự hanh thông, hợp tác bền lâu và gặt hái nhiều thắng lợi mới.",
  },
];
