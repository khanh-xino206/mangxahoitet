const API_URL = "https://jsonplaceholder.typicode.com/posts";

export async function getPosts(signal) {
  const response = await fetch(`${API_URL}?_limit=5`, { signal });
  if (!response.ok) throw new Error("Không tải được bài viết");
  const data = await response.json();

  return data.map((item) => ({
    id: `api-${item.id}`,
    author: `Thành viên ${item.userId}`,
    handle: `@member${item.userId}`,
    avatarText: `T${item.userId}`,
    avatarBg: "#15803D",
    avatarImage: "",
    location: "Cộng đồng",
    time: "Từ REST API",
    createdAt: Date.now() - item.id * 1000,
    category: "moments",
    mood: "🏮 Kết nối API",
    cardTheme: "classic",
    illustration: "none",
    customImage: "",
    content: item.body,
    reactions: { heart: 0, lixi: 0, flower: 0, clap: 0 },
    userReaction: null,
    lixiReceived: 0,
    bookmarked: false,
    comments: [],
  }));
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
