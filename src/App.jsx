// Component gốc quản lý toàn bộ trạng thái, lưu trữ localStorage và điều phối các trang/tính năng của Tết Letters 2027
import { useEffect, useMemo, useRef, useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import Header from "./components/layout/ThanhDauTrang";
import CountdownBanner from "./components/layout/BannerDemNguocTet";
import LeftSidebar from "./components/layout/CotTraiHoSoVaChuDe";
import StoriesBar from "./components/bang-tin/ThanhKhoanhKhacStories";
import PostComposer from "./components/bang-tin/KhungSoanBaiViet";
import NewsFeed from "./components/bang-tin/DanhSachBangTin";
import RightSidebar from "./components/layout/CotPhaiTienIchTet";
import FortuneAndLixiView from "./components/tinh-nang-tet/TrangGieoQueVaLiXi";
import GreetingCardStudio from "./components/tinh-nang-tet/TrangTaoThiepTet";
import TetDecorations from "./components/dung-chung/HieuUngHoaPhaoTet";
import ProfileModal from "./components/dung-chung/HopThoaiSuaHoSo";
import Footer from "./components/layout/ChanTrang";
import Navigation from "./components/Navigation";
import HomePage from "./pages/HomePage";
import CreatePostPage from "./pages/CreatePostPage";
import MapPage from "./pages/MapPage";
import ProfilePage from "./pages/ProfilePage";
import AboutPage from "./pages/AboutPage";
import { getPosts, sendPost } from "./services/postService";
import {
  AVATAR_BY_AUTHOR,
  CATEGORIES,
  DEFAULT_USER_AVATAR,
  FORTUNE_SLIPS,
  INITIAL_POSTS,
  STORIES,
  SUGGESTED_FRIENDS,
} from "./data/duLieuTet2027";

// Khóa lưu trạng thái ứng dụng trên localStorage và cấu hình mặc định của người dùng / Ví Lộc
const STORAGE_KEY = "tet-letters-2027-state-v1";

const DEFAULT_USER = {
  name: "Bạn Xuân 2027",
  handle: "@xuan.dinhmui27",
  avatarText: "BX",
  avatarBg: "#9E1B1E",
  avatarImage: DEFAULT_USER_AVATAR,
  coverId: "flower-road",
  location: "TP.HCM",
  bio: "Đếm ngược từng ngày về sum vầy đón Tết Đinh Mùi 2027 cùng gia đình! 🏮",
};

const LIXI_AMOUNTS = [68000, 88000, 128000, 168000, 202700, 268000];
const DEFAULT_WALLET_BALANCE = 2027000;

function hydrateUser(savedUser, fallbackUser = DEFAULT_USER) {
  if (!savedUser) return fallbackUser;
  const fixedText = savedUser.avatarText === "B2" ? "BX" : savedUser.avatarText;
  const fixedLocation =
    savedUser.location === "TP. Hồ Chí Minh" ? "TP.HCM" : savedUser.location;
  if (savedUser.avatarImage || savedUser.avatarRemoved) {
    return { ...savedUser, avatarText: fixedText, location: fixedLocation };
  }
  return {
    ...savedUser,
    avatarText: fixedText,
    location: fixedLocation,
    avatarImage: DEFAULT_USER_AVATAR,
  };
}

// Chuẩn hóa danh sách bài viết và bình luận từ localStorage (đồng bộ avatar, bài nổi bật)
function hydratePosts(savedPosts, user, previousUser = null) {
  if (!Array.isArray(savedPosts)) return INITIAL_POSTS;
  return savedPosts.map((post) => {
    const isCurrentUser =
      post.handle === user.handle ||
      (previousUser?.handle && post.handle === previousUser.handle) ||
      (!post.handle && previousUser && post.author === previousUser.name);
    const postAvatar =
      (isCurrentUser ? user.avatarImage : post.avatarImage || AVATAR_BY_AUTHOR[post.author]) ||
      "";
    const normalizedLixi =
      post.id === 105 && post.lixiReceived === 500000 ? 268000 : post.lixiReceived;
    const isFeatured = post.featured ?? post.id === 105;
    const comments = Array.isArray(post.comments)
      ? post.comments.map((cmt) => ({
        ...cmt,
        ...((previousUser && cmt.handle === previousUser.handle) ||
        (!cmt.handle && previousUser && cmt.author === previousUser.name)
          ? {
            author: user.name,
            handle: user.handle,
            avatarText: user.avatarText,
            avatarBg: user.avatarBg,
          }
          : {}),
        avatarImage:
          (cmt.handle === user.handle ||
          (previousUser && cmt.handle === previousUser.handle) ||
          cmt.author === user.name ||
          (previousUser && cmt.author === previousUser.name)
            ? user.avatarImage
            : cmt.avatarImage || AVATAR_BY_AUTHOR[cmt.author]) ||
          "",
      }))
      : [];
    return {
      ...post,
      ...(isCurrentUser
        ? {
          author: user.name,
          handle: user.handle,
          avatarText: user.avatarText,
          avatarBg: user.avatarBg,
        }
        : {}),
      avatarImage: postAvatar,
      lixiReceived: normalizedLixi,
      featured: isFeatured,
      comments,
    };
  });
}

// Chuẩn hóa danh sách bạn bè gợi ý và gắn lại avatar theo tên tác giả
function hydrateFriends(savedFriends) {
  if (!Array.isArray(savedFriends)) return SUGGESTED_FRIENDS;
  return savedFriends.map((f) => ({
    ...f,
    avatarImage: f.avatarImage || AVATAR_BY_AUTHOR[f.name] || "",
  }));
}

// Đọc trạng thái đã lưu từ localStorage, trả về null nếu chưa có hoặc JSON lỗi
function loadSavedState(storageKey = STORAGE_KEY) {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function App() {
  const navigate = useNavigate();
  const storageKey = STORAGE_KEY;
  const saved = useMemo(() => loadSavedState(storageKey), [storageKey]);

  // Trạng thái dữ liệu chính (khởi tạo từ localStorage nếu có)
  const [currentUser, setCurrentUser] = useState(() =>
    hydrateUser(saved?.currentUser, DEFAULT_USER)
  );
  const [posts, setPosts] = useState(() =>
    hydratePosts(
      saved?.posts,
      hydrateUser(saved?.currentUser, DEFAULT_USER),
      null
    )

    
  );
  const [walletBalance, setWalletBalance] = useState(() =>
    typeof saved?.walletBalance === "number" ? saved.walletBalance : DEFAULT_WALLET_BALANCE
  );
  const [lixiHistory, setLixiHistory] = useState(() => saved?.lixiHistory || []);
  const [friends, setFriends] = useState(() => hydrateFriends(saved?.friends));
  const [addedFriendSlugs, setAddedFriendSlugs] = useState(() =>
    Array.isArray(saved?.addedFriendSlugs) ? saved.addedFriendSlugs : ["minhanh.xuan", "quocbao.hn"]
  );

  // Trạng thái giao diện, bộ lọc và hộp thoại
  const [activeTab, setActiveTab] = useState("feed");
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [showComposer, setShowComposer] = useState(false);
  const [likedOnly, setLikedOnly] = useState(false);
  const [showPetals, setShowPetals] = useState(true);
  const [burstKey, setBurstKey] = useState(0);
  const [drawnFortune, setDrawnFortune] = useState(null);
  const [openedEnvelope, setOpenedEnvelope] = useState(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [toast, setToast] = useState("");
  const [loadingApi, setLoadingApi] = useState(true);
  const [apiError, setApiError] = useState("");
  const [sendingPost, setSendingPost] = useState(false);
  const [sendError, setSendError] = useState("");

  const composerRef = useRef(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    if (showComposer) composerRef.current?.focus();
  }, [showComposer]);

  // Lưu dữ liệu trên trình duyệt riêng theo tài khoản đang đăng nhập
  useEffect(() => {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          posts,
          currentUser,
          walletBalance,
          lixiHistory,
          friends,
          addedFriendSlugs,
        })
      );
    } catch (error) {
      notify(
        error instanceof Error
          ? `Không thể lưu dữ liệu trên trình duyệt: ${error.message}`
          : "Không thể lưu dữ liệu trên trình duyệt."
      );
    }
  }, [storageKey, posts, currentUser, walletBalance, lixiHistory, friends, addedFriendSlugs]);

  // Cập nhật tiêu đề tab trình duyệt theo số lượng bài viết hiện có
  useEffect(() => {
    document.title = `Tết Letters 2027 · ${posts.length} bài viết Xuân Đinh Mùi`;
  }, [posts.length]);

  async function loadApiPosts(signal) {
    try {
      setLoadingApi(true);
      setApiError("");
      const apiPosts = await getPosts(signal);
      setPosts((current) => {
        const withoutApiPosts = current.filter((post) => !String(post.id).startsWith("api-"));
        return [...withoutApiPosts, ...apiPosts];
      });
    } catch (error) {
      if (error?.name !== "AbortError") {
        setApiError(error instanceof Error ? error.message : "Không tải được bài viết");
      }
    } finally {
      if (!signal?.aborted) setLoadingApi(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    loadApiPosts(controller.signal);
    return () => controller.abort();
  }, []);

  // Dọn bộ đếm thời gian thông báo toast khi component bị hủy
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Hiển thị thông báo toast ngắn hạn ở góc màn hình (tự ẩn sau 3.2 giây)
  function notify(message) {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(""), 3200);
  }

  // Kích hoạt hiệu ứng pháo hoa/bắn hạt chúc mừng
  function triggerBurst() {
    setBurstKey((prev) => prev + 1);
  }

  // Tạo bài viết mới, thêm lên đầu bảng tin và chuyển về tab Bảng tin
  async function handleCreatePost({
    content,
    category = "wishes",
    mood = "🏮 Đón Xuân",
    cardTheme = "classic",
    illustration = "none",
    customImage = "",
  }) {
    try {
      setSendingPost(true);
      setSendError("");
      await sendPost({
        topic: CATEGORIES.find((item) => item.id === category)?.label || "Chia sẻ",
        content,
      });
      const newPost = {
        id: `local-${Date.now()}`,
        author: currentUser.name,
        handle: currentUser.handle,
        avatarText: currentUser.avatarText,
        avatarBg: currentUser.avatarBg,
        avatarImage: currentUser.avatarImage || "",
        location: currentUser.location,
        time: "Vừa xong",
        createdAt: Date.now(),
        category,
        mood,
        cardTheme,
        illustration,
        customImage,
        content,
        reactions: { heart: 1, lixi: 0, flower: 0, clap: 0 },
        userReaction: "heart",
        lixiReceived: 0,
        bookmarked: false,
        comments: [],
      };
      setPosts((prev) => [newPost, ...prev]);
      setActiveTab("feed");
      setActiveCategory("all");
      triggerBurst();
      notify("🏮 Đã đăng bài viết đón Xuân Đinh Mùi 2027!");
      navigate("/");
      return true;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Gửi bài viết thất bại";
      setSendError(message);
      notify(message);
      return false;
    } finally {
      setSendingPost(false);
    }
  }

  // Thả hoặc đổi/hủy biểu cảm trên bài viết (mỗi người chọn 1 biểu cảm mỗi bài)
  function handleReact(postId, reactionKey) {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const prevKey = post.userReaction;
        const nextReactions = { ...post.reactions };

        if (prevKey === reactionKey) {
          nextReactions[reactionKey] = Math.max(0, nextReactions[reactionKey] - 1);
          return { ...post, reactions: nextReactions, userReaction: null };
        }

        if (prevKey) {
          nextReactions[prevKey] = Math.max(0, nextReactions[prevKey] - 1);
        }
        nextReactions[reactionKey] = nextReactions[reactionKey] + 1;
        return { ...post, reactions: nextReactions, userReaction: reactionKey };
      })
    );
  }

  // Trừ 20.270đ từ Ví Lộc để mừng tuổi cho bài viết và ghi lại nhật ký Lì Xì
  function handleGiftLixi(postId) {
    const giftAmount = 20270;
    if (walletBalance < giftAmount) {
      notify("Ví Lộc đã hết! Hãy qua mục Lì Xì & Quẻ bốc thêm bao đỏ nhé 🧧");
      return;
    }

    const targetPost = posts.find((p) => p.id === postId);
    setWalletBalance((prev) => prev - giftAmount);
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
            ...post,
            lixiReceived: (post.lixiReceived || 0) + giftAmount,
            reactions: { ...post.reactions, lixi: post.reactions.lixi + 1 },
          }
          : post
      )
    );
    setLixiHistory((prev) => [
      {
        id: `lx-${Date.now()}`,
        text: `Mừng tuổi bài viết của ${targetPost?.author || "bạn bè"}`,
        delta: -giftAmount,
      },
      ...prev.slice(0, 9),
    ]);
    triggerBurst();
    notify(`🧧 Đã gửi lì xì lộc 20.270đ tới ${targetPost?.author || "bạn bè"}!`);
  }

  // Thêm bình luận mới của người dùng hiện tại vào bài viết
  function handleAddComment(postId, text) {
    const newComment = {
      id: `cmt-${Date.now()}`,
      author: currentUser.name,
      handle: currentUser.handle,
      avatarText: currentUser.avatarText,
      avatarBg: currentUser.avatarBg,
      avatarImage: currentUser.avatarImage || "",
      time: "Vừa xong",
      text,
    };
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, comments: [...post.comments, newComment] }
          : post
      )
    );
    notify("💬 Đã gửi bình luận chúc Tết!");
  }

  // Bật/tắt trạng thái lưu bài viết (bookmark)
  function handleToggleBookmark(postId) {
    let isNowSaved = false;
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        isNowSaved = !post.bookmarked;
        return { ...post, bookmarked: isNowSaved };
      })
    );
    notify(isNowSaved ? "🔖 Đã lưu vào mục Đã lưu!" : "Đã bỏ lưu bài viết.");
  }

  // Xóa bài viết khỏi bảng tin
  function handleDeletePost(postId) {
    setPosts((prev) => prev.filter((post) => post.id !== postId));
    notify("🗑️ Đã xóa bài viết của bạn.");
  }

  // Lọc bảng tin theo hashtag được chọn (nhấn lại lần nữa để bỏ lọc)
  function handleSelectHashtag(tag) {
    setActiveTab("feed");
    setSearchQuery((prev) =>
      prev.toLowerCase() === tag.toLowerCase() ? "" : tag
    );
  }

  // Sao chép nội dung lời chúc vào clipboard và hiển thị thông báo
  function handleCopyText(text) {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => { });
    }
    notify("📋 Đã sao chép lời chúc Tết 2027!");
  }

  // Sao chép nội dung bài viết kèm tên tác giả
  function handleSharePost(post) {
    handleCopyText(`${post.author}: "${post.content}"`);
  }

  // Rút ngẫu nhiên một quẻ Đinh Mùi 2027
  function handleDrawFortune() {
    const randomIndex = Math.floor(Math.random() * FORTUNE_SLIPS.length);
    setDrawnFortune(FORTUNE_SLIPS[randomIndex]);
    triggerBurst();
    notify("🎋 Quẻ Đinh Mùi 2027 đã hiện linh!");
  }

  // Chia sẻ nội dung quẻ vừa rút thành bài viết mới trên bảng tin
  function handlePostFortune() {
    if (!drawnFortune) return;
    handleCreatePost({
      content: `🎋 Vừa gieo được ${drawnFortune.title} [${drawnFortune.level}]:\n“${drawnFortune.poem.join(
        " / "
      )}”\n🔢 Số may mắn: ${drawnFortune.luckyNumber} · 🎨 ${drawnFortune.luckyColor
        }\n#TetDinhMui2027 #GieoQue2027`,
      category: "wishes",
      mood: "🐐 Đinh Mùi 2027",
      cardTheme: "gold",
    });
  }

  // Bốc bao lì xì ngẫu nhiên để cộng tiền vào Ví Lộc và lưu nhật ký
  function handlePickEnvelope(index, label) {
    const amount = LIXI_AMOUNTS[Math.floor(Math.random() * LIXI_AMOUNTS.length)];
    setOpenedEnvelope({ index, label, amount });
    setWalletBalance((prev) => prev + amount);
    setLixiHistory((prev) => [
      {
        id: `env-${Date.now()}`,
        text: `Bốc bao Lì Xì "${label}" đầu xuân`,
        delta: amount,
      },
      ...prev.slice(0, 9),
    ]);
    triggerBurst();
    notify(`🧧 Chúc mừng! Bao "${label}" mang về ${amount.toLocaleString("vi-VN")}đ!`);
  }

  // Đánh dấu đã gửi lời chúc cho bạn bè gợi ý ở thanh bên phải
  function handleSendFriendWish(friendId) {
    const target = friends.find((f) => f.id === friendId);
    setFriends((prev) =>
      prev.map((f) => (f.id === friendId ? { ...f, sentWish: true } : f))
    );
    notify(`🌸 Đã gửi lời chúc Đinh Mùi 2027 tới ${target?.name || "bạn"}!`);
  }

  // Kết bạn / hủy kết bạn trên trang cá nhân người khác
  function handleToggleFriend(slug, friendName) {
    setAddedFriendSlugs((prev) => {
      const exists = prev.includes(slug);
      notify(
        exists
          ? `Đã hủy kết bạn với ${friendName}.`
          : `🤝 Đã kết bạn Xuân Đinh Mùi 2027 với ${friendName}!`
      );
      return exists ? prev.filter((item) => item !== slug) : [...prev, slug];
    });
  }

  // Đổi ảnh bìa trang cá nhân của người dùng hiện tại
  function handleChangeCover(coverId) {
    setCurrentUser((prev) => ({ ...prev, coverId }));
  }

  // Xóa dữ liệu localStorage và khôi phục toàn bộ trạng thái mẫu ban đầu
  function handleResetDemo() {
    localStorage.removeItem(storageKey);
    setPosts(INITIAL_POSTS);
    setCurrentUser(DEFAULT_USER);
    setWalletBalance(DEFAULT_WALLET_BALANCE);
    setLixiHistory([]);
    setFriends(SUGGESTED_FRIENDS);
    setAddedFriendSlugs(["minhanh.xuan", "quocbao.hn"]);
    setActiveCategory("all");
    setSearchQuery("");
    setLikedOnly(false);
    setShowComposer(false);
    setActiveTab("feed");
    notify("🔄 Đã khôi phục dữ liệu mẫu Tết Letters 2027!");
  }

  // Bật/tắt hiệu ứng cánh hoa rơi trên nền trang
  function handleToggleEffects() {
    setShowPetals((prev) => {
      const next = !prev;
      if (next) {
        triggerBurst();
        notify("🌸 Đã bật hiệu ứng hoa xuân & khai pháo 2027!");
      } else {
        notify("Đã tắt hiệu ứng hoa xuân.");
      }
      return next;
    });
  }

  // Tính toán số bài đã lưu, danh sách tab điều hướng và bộ lọc + sắp xếp bài viết
  const savedCount = useMemo(
    () => posts.filter((p) => p.bookmarked).length,
    [posts]
  );

  const navTabs = useMemo(
    () => [
      { id: "feed", label: "Bảng tin", icon: "🏮" },
      { id: "fortune", label: "Lì Xì & Quẻ", icon: "🧧" },
      { id: "cards", label: "Thiệp 2027", icon: "✉️" },
      { id: "saved", label: `Đã lưu (${savedCount})`, shortLabel: "Đã lưu", badge: savedCount, icon: "🔖" },
    ],
    [savedCount]
  );

  const userPostCount = useMemo(
    () => posts.filter((p) => p.author === currentUser.name).length,
    [posts, currentUser.name]
  );

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = posts.filter((post) => {
      if (activeTab === "saved" && !post.bookmarked) return false;
      if (activeTab === "feed" && activeCategory !== "all" && post.category !== activeCategory) {
        return false;
      }
      if (likedOnly && post.userReaction !== "heart") return false;
      if (!q) return true;
      return (
        post.content.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        post.location.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === "popular") {
        const sumA = a.reactions.heart + a.reactions.lixi + a.reactions.flower + a.reactions.clap;
        const sumB = b.reactions.heart + b.reactions.lixi + b.reactions.flower + b.reactions.clap;
        return sumB - sumA;
      }
      if (sortBy === "lixi") {
        return (b.lixiReceived || 0) - (a.lixiReceived || 0);
      }
      return (b.createdAt || b.id) - (a.createdAt || a.id);
    });
  }, [posts, activeTab, activeCategory, searchQuery, sortBy, likedOnly]);

  return (
    <div className="tet-app">
      <TetDecorations showPetals={showPetals} burstKey={burstKey} />

      <Header
        tabs={navTabs}
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          navigate("/");
        }}
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          if (activeTab !== "feed" && activeTab !== "saved") {
            setActiveTab("feed");
          }
        }}
        showPetals={showPetals}
        onToggleEffects={handleToggleEffects}
        currentUser={currentUser}
        onOpenMyProfile={() => navigate("/profile")}
      />

      <Navigation />

      <Routes>
        <Route
          path="/"
          element={
      <HomePage>
        <CountdownBanner
          onOpenFortune={() => setActiveTab("fortune")}
          onOpenCards={() => setActiveTab("cards")}
        />

        {/* Thanh lọc chủ đề nhanh dành riêng cho màn hình di động */}
        {(activeTab === "feed" || activeTab === "saved") && (
          <>
            <div className="mobile-category-strip" aria-label="Lọc nhanh chủ đề">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`nav-pill ${activeCategory === cat.id ? "nav-pill--active" : ""}`}
                  onClick={() => {
                    setActiveTab("feed");
                    setActiveCategory(cat.id);
                  }}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>

            <div className="social-layout">
              <LeftSidebar
                currentUser={currentUser}
                userPostCount={userPostCount}
                activeCategory={activeCategory}
                onCategoryChange={(catId) => {
                  setActiveTab("feed");
                  setActiveCategory(catId);
                }}
                searchQuery={searchQuery}
                onSelectHashtag={handleSelectHashtag}
                onOpenProfileModal={() => setShowProfileModal(true)}
              />

              <div className="feed-column">
                {activeTab === "feed" && (
                  <>
                    <StoriesBar
                      stories={STORIES}
                      currentUser={currentUser}
                      onOpenComposer={() => setShowComposer(true)}
                      onNotify={notify}
                    />
                    <button
                      type="button"
                      className="btn-primary composer-toggle"
                      aria-expanded={showComposer}
                      aria-controls="post-composer"
                      onClick={() => setShowComposer((visible) => !visible)}
                    >
                      {showComposer ? "Đóng biểu mẫu" : "Tạo bài viết"}
                    </button>
                    {showComposer && (
                      <div id="post-composer">
                        <PostComposer
                          currentUser={currentUser}
                          onCreatePost={handleCreatePost}
                          inputRef={composerRef}
                        />
                      </div>
                    )}
                    {sendingPost && <p className="api-status api-status--loading" role="status">Đang gửi bài viết...</p>}
                    {sendError && <p className="api-status api-status--error" role="alert">{sendError}</p>}
                  </>
                )}

                <div className="api-feed-status">
                  <span>
                    API: {posts.filter((post) => String(post.id).startsWith("api-")).length} bài ·
                    Cục bộ: {posts.filter((post) => String(post.id).startsWith("local-")).length} bài
                  </span>
                  <button type="button" onClick={() => loadApiPosts()} disabled={loadingApi}>
                    {loadingApi ? "Đang tải lại..." : "Tải lại từ API"}
                  </button>
                </div>
                {loadingApi && <p className="api-status api-status--loading" role="status">Đang tải bài viết từ API...</p>}
                {apiError && (
                  <p className="api-status api-status--error" role="alert">
                    {apiError}. Đang dùng dữ liệu mẫu.
                  </p>
                )}

                <NewsFeed
                  posts={filteredPosts}
                  totalCount={posts.length}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  activeCategory={activeCategory}
                  searchQuery={searchQuery}
                  likedOnly={likedOnly}
                  onLikedOnlyChange={setLikedOnly}
                  onlySaved={activeTab === "saved"}
                  onClearFilters={() => {
                    setActiveCategory("all");
                    setSearchQuery("");
                    setLikedOnly(false);
                    setActiveTab("feed");
                  }}
                  currentUserName={currentUser.name}
                  onReact={handleReact}
                  onGiftLixi={handleGiftLixi}
                  onAddComment={handleAddComment}
                  onToggleBookmark={handleToggleBookmark}
                  onDeletePost={handleDeletePost}
                  onSelectHashtag={handleSelectHashtag}
                  onSharePost={handleSharePost}
                />
              </div>

              <RightSidebar
                drawnFortune={drawnFortune}
                onDrawFortune={handleDrawFortune}
                onPostFortune={handlePostFortune}
                openedEnvelope={openedEnvelope}
                onPickEnvelope={handlePickEnvelope}
                friends={friends}
                onSendFriendWish={handleSendFriendWish}
                onOpenFullFortune={() => setActiveTab("fortune")}
              />
            </div>
          </>
        )}

        {/* Trang con Lì Xì & Gieo Quẻ */}
        {activeTab === "fortune" && (
          <FortuneAndLixiView
            drawnFortune={drawnFortune}
            onDrawFortune={handleDrawFortune}
            onPostFortune={handlePostFortune}
            openedEnvelope={openedEnvelope}
            onPickEnvelope={handlePickEnvelope}
            walletBalance={walletBalance}
            lixiHistory={lixiHistory}
          />
        )}

        {/* Trang con Xưởng viết Thiệp Tết 2027 */}
        {activeTab === "cards" && (
          <GreetingCardStudio
            currentUser={currentUser}
            onPublishCard={({ content, cardTheme }) =>
              handleCreatePost({
                content,
                category: "wishes",
                mood: "🧧 Phát Lộc",
                cardTheme,
              })
            }
            onCopyText={handleCopyText}
            onNotify={notify}
          />
        )}
      </HomePage>
          }
        />
        <Route
          path="/create"
          element={
            <CreatePostPage
              currentUser={currentUser}
              onCreatePost={handleCreatePost}
              inputRef={composerRef}
              sending={sendingPost}
              error={sendError}
            />
          }
        />
        <Route
          path="/map"
          element={<MapPage />}
        />
        <Route
          path="/profile"
          element={
            <ProfilePage
              currentUser={currentUser}
              posts={posts}
              friends={friends}
              addedFriendSlugs={addedFriendSlugs}
              onToggleFriend={handleToggleFriend}
              onSendFriendWish={handleSendFriendWish}
              onEditProfile={() => setShowProfileModal(true)}
              onChangeCover={handleChangeCover}
              onOpenCards={() => {
                setActiveTab("cards");
                navigate("/");
              }}
              onReact={handleReact}
              onGiftLixi={handleGiftLixi}
              onAddComment={handleAddComment}
              onToggleBookmark={handleToggleBookmark}
              onDeletePost={handleDeletePost}
              onSelectHashtag={handleSelectHashtag}
              onSharePost={handleSharePost}
              onNotify={notify}
            />
          }
        />
        <Route
          path="/profile/:handle"
          element={
            <ProfilePage
              currentUser={currentUser}
              posts={posts}
              friends={friends}
              addedFriendSlugs={addedFriendSlugs}
              onToggleFriend={handleToggleFriend}
              onSendFriendWish={handleSendFriendWish}
              onEditProfile={() => setShowProfileModal(true)}
              onChangeCover={handleChangeCover}
              onOpenCards={() => {
                setActiveTab("cards");
                navigate("/");
              }}
              onReact={handleReact}
              onGiftLixi={handleGiftLixi}
              onAddComment={handleAddComment}
              onToggleBookmark={handleToggleBookmark}
              onDeletePost={handleDeletePost}
              onSelectHashtag={handleSelectHashtag}
              onSharePost={handleSharePost}
              onNotify={notify}
            />
          }
        />
        <Route path="/about" element={<AboutPage />} />
        <Route
          path="*"
          element={
            <main className="tet-main">
              <p role="status">Không tìm thấy trang.</p>
            </main>
          }
        />
      </Routes>

      <Footer onResetDemo={handleResetDemo} />

      {/* Thanh điều hướng dưới cùng trên thiết bị di động */}
      <nav className="mobile-bottom-nav" aria-label="Điều hướng di động">
        {navTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`mobile-bottom-nav__item ${activeTab === tab.id ? "mobile-bottom-nav__item--active" : ""
              }`}
            onClick={() => {
              setActiveTab(tab.id);
              navigate("/");
            }}
          >
            <span className="mobile-bottom-nav__icon">
              {tab.icon}
              {tab.badge > 0 && (
                <span className="mobile-bottom-nav__badge">{tab.badge}</span>
              )}
            </span>
            <span>{tab.shortLabel || tab.label}</span>
          </button>
        ))}
      </nav>

      {/* Modal chỉnh sửa hồ sơ và đồng bộ thông tin lên các bài viết/bình luận cũ của người dùng */}
      {showProfileModal && (
        <ProfileModal
          user={currentUser}
          onClose={() => setShowProfileModal(false)}
          onSave={(updated) => {
            const prevHandle = currentUser.handle;
            const prevName = currentUser.name;
            setCurrentUser(updated);
            setPosts((prev) =>
              prev.map((post) => {
                const isUserPost = post.handle === prevHandle;
                const updatedComments = post.comments.map((cmt) =>
                  cmt.handle === prevHandle || (!cmt.handle && cmt.author === prevName)
                    ? {
                      ...cmt,
                      author: updated.name,
                      handle: updated.handle,
                      avatarText: updated.avatarText,
                      avatarBg: updated.avatarBg,
                      avatarImage: updated.avatarImage || "",
                    }
                    : cmt
                );
                if (!isUserPost) {
                  return { ...post, comments: updatedComments };
                }
                return {
                  ...post,
                  author: updated.name,
                  avatarText: updated.avatarText,
                  avatarBg: updated.avatarBg,
                  avatarImage: updated.avatarImage || "",
                  location: updated.location,
                  comments: updatedComments,
                };
              })
            );
            notify("✨ Đã cập nhật hồ sơ Xuân 2027!");
          }}
        />
      )}

      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
