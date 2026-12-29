import { AVATAR_BY_AUTHOR } from "../data/duLieuTet2027";

const API_URL = "https://jsonplaceholder.typicode.com/posts";
const tetImage = (index) => `${import.meta.env.BASE_URL}images/tet-post-${index}.png`;

const TET_COMMUNITY_POSTS = [
  {
    author: "Nguyễn Minh Anh",
    handle: "@minhanh.xuan",
    avatarText: "MA",
    avatarBg: "#B91C1C",
    location: "Đường hoa Nguyễn Huệ, TP.HCM",
    time: "15 phút trước",
    category: "travel",
    mood: "🐉 Đường hoa ngày Tết",
    cardTheme: "gold",
    illustration: "none",
    customImage: tetImage(1),
    imageAlt: "Tạo hình rồng hoa rực rỡ giữa đường hoa Nguyễn Huệ",
    content:
      "Rồng hoa rực rỡ giữa lòng thành phố, nhìn là thấy không khí du xuân ùa về 🐉🌼 Cả nhà đã ghé đường hoa Nguyễn Huệ chưa? #DuXuan #TetDinhMui2027",
  },
  {
    author: "Trần Quốc Bảo",
    handle: "@quocbao.hn",
    avatarText: "QB",
    avatarBg: "#991B1B",
    location: "Bưu điện TP.HCM",
    time: "42 phút trước",
    category: "wishes",
    mood: "📮 Check-in đầu xuân",
    cardTheme: "gold",
    illustration: "none",
    customImage: tetImage(2),
    imageAlt: "Mặt tiền vàng của Bưu điện Trung tâm Sài Gòn",
    content:
      "Ghé Bưu điện Trung tâm Sài Gòn gửi một tấm thiệp chúc Tết cho người thân xa nhà. Mong năm mới ai cũng nhận được thật nhiều tin vui 💌 #SaiGon #ChucTet2027",
  },
  {
    author: "Lê Hoài Nam",
    handle: "@hoainam.kitchen",
    avatarText: "HN",
    avatarBg: "#15803D",
    location: "Miền sông nước",
    time: "1 giờ trước",
    category: "food",
    mood: "🛶 Du xuân sông nước",
    cardTheme: "classic",
    illustration: "none",
    customImage: tetImage(3),
    imageAlt: "Khung cảnh sông nước đông vui với thuyền du xuân",
    content:
      "Một chuyến du xuân miền sông nước, ngồi thuyền ngắm cảnh và tận hưởng một ngày thong thả bên gia đình. Tết vui nhất là được đi cùng nhau 🛶 #DuXuan #TetSumVay",
  },
  {
    author: "Phạm Thu Hà",
    handle: "@thuha.art",
    avatarText: "TH",
    avatarBg: "#B45309",
    location: "Thảo Cầm Viên, TP.HCM",
    time: "2 giờ trước",
    category: "travel",
    mood: "🦒 Cả nhà đi chơi Tết",
    cardTheme: "gold",
    illustration: "none",
    customImage: tetImage(4),
    imageAlt: "Cổng Thảo Cầm Viên Sài Gòn dưới tán cây xanh",
    content:
      "Đầu năm đưa cả nhà ghé Thảo Cầm Viên, vừa dạo dưới hàng cây xanh vừa ngắm các bạn thú. Một buổi đi chơi nhẹ nhàng mà vui hết nấc 🌳🦒 #ThaoCamVien #DuXuan",
  },
  {
    author: "Võ Gia Huy",
    handle: "@giahuy.dev",
    avatarText: "GH",
    avatarBg: "#7C2D12",
    location: "Chùa Vĩnh Nghiêm, TP.HCM",
    time: "3 giờ trước",
    category: "moments",
    mood: "🙏 Lễ chùa đầu năm",
    cardTheme: "crimson",
    illustration: "none",
    customImage: tetImage(5),
    imageAlt: "Dòng người đi lễ tại Chùa Vĩnh Nghiêm vào buổi tối",
    content:
      "Đầu năm cùng gia đình đi lễ chùa, cầu mong một năm bình an, khỏe mạnh và nhiều điều thiện lành. Chúc mọi người đi lễ vui vẻ, nhớ giữ gìn trật tự nhé 🙏🏮 #LeChuaDauNam #BinhAn",
  },
];

export async function getPosts(signal) {
  const response = await fetch(`${API_URL}?_limit=5`, { signal });
  if (!response.ok) throw new Error("Không tải được bài viết");
  const data = await response.json();

  return data.map((item, index) => {
    const sample = TET_COMMUNITY_POSTS[index % TET_COMMUNITY_POSTS.length];
    return {
      id: `api-${item.id}`,
      ...sample,
      avatarImage: AVATAR_BY_AUTHOR[sample.author] || "",
      createdAt: Date.now() - (index + 1) * 15 * 60 * 1000,
      customImage: sample.customImage,
      imageAlt: sample.imageAlt,
      reactions: { heart: 0, lixi: 0, flower: 0, clap: 0 },
      userReaction: null,
      lixiReceived: 0,
      bookmarked: false,
      comments: [],
    };
  });
}

export async function sendPost(post) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: post.topic,
      body: post.content,
      userId: 1,
    }),
  });
  if (!response.ok) throw new Error("Gửi bài viết thất bại");
  return response.json();
}
