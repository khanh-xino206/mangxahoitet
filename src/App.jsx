import { useEffect, useMemo, useRef, useState } from "react";
import Header from "./components/Header";
import CountdownBanner from "./components/CountdownBanner";
import LeftSidebar from "./components/LeftSidebar";
import StoriesBar from "./components/StoriesBar";
import PostComposer from "./components/PostComposer";
import NewsFeed from "./components/NewsFeed";
import RightSidebar from "./components/RightSidebar";
import FortuneAndLixiView from "./components/FortuneAndLixiView";
import GreetingCardStudio from "./components/GreetingCardStudio";
import TetDecorations from "./components/TetDecorations";
import ProfileModal from "./components/ProfileModal";
import Footer from "./components/Footer";
import {
  AVATAR_BY_AUTHOR,
  CATEGORIES,
  DEFAULT_USER_AVATAR,
  FORTUNE_SLIPS,
  INITIAL_POSTS,
  STORIES,
  SUGGESTED_FRIENDS,
} from "./data/tetData";

const STORAGE_KEY = "tet-letters-2027-state-v1";

const DEFAULT_USER = {
  name: "Bạn Xuân 2027",
  handle: "@xuan.dinhmui27",
  avatarText: "BX",
  avatarBg: "#9E1B1E",
  avatarImage: DEFAULT_USER_AVATAR,
  location: "TP.HCM",
  bio: "Đếm ngược từng ngày về sum vầy đón Tết Đinh Mùi 2027 cùng gia đình! 🏮",
};

const LIXI_AMOUNTS = [68000, 88000, 128000, 168000, 202700, 268000];
const DEFAULT_WALLET_BALANCE = 2027000;

function hydrateUser(savedUser) {
  if (!savedUser) return DEFAULT_USER;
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

function hydratePosts(savedPosts, user) {
  if (!Array.isArray(savedPosts)) return INITIAL_POSTS;
  return savedPosts.map((post) => {
    const isCurrentUser = post.handle === user.handle;
    const postAvatar =
      post.avatarImage ||
      (isCurrentUser ? user.avatarImage : AVATAR_BY_AUTHOR[post.author]) ||
      "";
    const normalizedLixi =
      post.id === 105 && post.lixiReceived === 500000 ? 268000 : post.lixiReceived;
    const isFeatured = post.featured ?? post.id === 105;
    const comments = Array.isArray(post.comments)
      ? post.comments.map((cmt) => ({
        ...cmt,
        avatarImage:
          cmt.avatarImage ||
          (cmt.handle === user.handle || cmt.author === user.name
            ? user.avatarImage
            : AVATAR_BY_AUTHOR[cmt.author]) ||
          "",
      }))
      : [];
    return {
      ...post,
      avatarImage: postAvatar,
      lixiReceived: normalizedLixi,
      featured: isFeatured,
      comments,
    };
  });
}

function hydrateFriends(savedFriends) {
  if (!Array.isArray(savedFriends)) return SUGGESTED_FRIENDS;
  return savedFriends.map((f) => ({
    ...f,
    avatarImage: f.avatarImage || AVATAR_BY_AUTHOR[f.name] || "",
  }));
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function App() {
  const saved = useMemo(() => loadSavedState(), []);

  const [currentUser, setCurrentUser] = useState(() => hydrateUser(saved?.currentUser));
  const [posts, setPosts] = useState(() =>
    hydratePosts(saved?.posts, hydrateUser(saved?.currentUser))
  );
  const [walletBalance, setWalletBalance] = useState(() =>
    typeof saved?.walletBalance === "number" ? saved.walletBalance : DEFAULT_WALLET_BALANCE
  );
  const [lixiHistory, setLixiHistory] = useState(() => saved?.lixiHistory || []);
  const [friends, setFriends] = useState(() => hydrateFriends(saved?.friends));

  const [activeTab, setActiveTab] = useState("feed");
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [showPetals, setShowPetals] = useState(true);
  const [burstKey, setBurstKey] = useState(0);
  const [drawnFortune, setDrawnFortune] = useState(null);
  const [openedEnvelope, setOpenedEnvelope] = useState(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [toast, setToast] = useState("");

  const composerRef = useRef(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ posts, currentUser, walletBalance, lixiHistory, friends })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [posts, currentUser, walletBalance, lixiHistory, friends]);

  useEffect(() => {
    document.title = `Tết Letters 2027 · ${posts.length} bài viết Xuân Đinh Mùi`;
  }, [posts.length]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  function notify(message) {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(""), 3200);
  }

  function triggerBurst() {
    setBurstKey((prev) => prev + 1);
  }

  function handleCreatePost({
    content,
    category = "wishes",
    mood = "🏮 Đón Xuân",
    cardTheme = "classic",
    illustration = "none",
    customImage = "",
  }) {
    const newPost = {
      id: Date.now(),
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
  }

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

  function handleDeletePost(postId) {
    setPosts((prev) => prev.filter((post) => post.id !== postId));
    notify("🗑️ Đã xóa bài viết của bạn.");
  }

  function handleSelectHashtag(tag) {
    setActiveTab("feed");
    setSearchQuery((prev) =>
      prev.toLowerCase() === tag.toLowerCase() ? "" : tag
    );
  }

  function handleCopyText(text) {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => { });
    }
    notify("📋 Đã sao chép lời chúc Tết 2027!");
  }

  function handleSharePost(post) {
    handleCopyText(`${post.author}: "${post.content}"`);
  }

  function handleDrawFortune() {
    const randomIndex = Math.floor(Math.random() * FORTUNE_SLIPS.length);
    setDrawnFortune(FORTUNE_SLIPS[randomIndex]);
    triggerBurst();
    notify("🎋 Quẻ Đinh Mùi 2027 đã hiện linh!");
  }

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

  function handleSendFriendWish(friendId) {
    const target = friends.find((f) => f.id === friendId);
    setFriends((prev) =>
      prev.map((f) => (f.id === friendId ? { ...f, sentWish: true } : f))
    );
    notify(`🌸 Đã gửi lời chúc Đinh Mùi 2027 tới ${target?.name || "bạn"}!`);
  }

  function handleResetDemo() {
    localStorage.removeItem(STORAGE_KEY);
    setPosts(INITIAL_POSTS);
    setCurrentUser(DEFAULT_USER);
    setWalletBalance(DEFAULT_WALLET_BALANCE);
    setLixiHistory([]);
    setFriends(SUGGESTED_FRIENDS);
    setActiveCategory("all");
    setSearchQuery("");
    setActiveTab("feed");
    notify("🔄 Đã khôi phục dữ liệu mẫu Tết Letters 2027!");
  }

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
  }, [posts, activeTab, activeCategory, searchQuery, sortBy]);

  return (
    <div className="tet-app">
      <TetDecorations showPetals={showPetals} burstKey={burstKey} />

      <Header
        tabs={navTabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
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
        onOpenProfileModal={() => setShowProfileModal(true)}
      />

      <main className="tet-main">
        <CountdownBanner
          onOpenFortune={() => setActiveTab("fortune")}
          onOpenCards={() => setActiveTab("cards")}
        />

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
                      onOpenComposer={() => composerRef.current?.focus()}
                      onNotify={notify}
                    />
                    <PostComposer
                      currentUser={currentUser}
                      onCreatePost={handleCreatePost}
                      inputRef={composerRef}
                    />
                  </>
                )}

                <NewsFeed
                  posts={filteredPosts}
                  totalCount={posts.length}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  activeCategory={activeCategory}
                  searchQuery={searchQuery}
                  onlySaved={activeTab === "saved"}
                  onClearFilters={() => {
                    setActiveCategory("all");
                    setSearchQuery("");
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
      </main>

      <Footer onResetDemo={handleResetDemo} />

      <nav className="mobile-bottom-nav" aria-label="Điều hướng di động">
        {navTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`mobile-bottom-nav__item ${activeTab === tab.id ? "mobile-bottom-nav__item--active" : ""
              }`}
            onClick={() => setActiveTab(tab.id)}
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
