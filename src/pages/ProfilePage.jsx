// Trang cá nhân riêng cho mọi tài khoản theo bố cục Facebook nhưng mang trọn phong cách Tết Đinh Mùi 2027
import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AvatarBadge from "../components/dung-chung/AnhDaiDien";
import FestiveIllustration from "../components/dung-chung/TranhMinhHoaTet";
import PostCard from "../components/bang-tin/TheBaiViet";
import {
  COVER_PRESETS,
  USER_PROFILES,
  getCoverPreset,
  getProfileSlug,
} from "../data/duLieuTet2027";

function formatVnd(amount) {
  return `${(amount || 0).toLocaleString("vi-VN")}đ`;
}

function ProfilePage(props) {
  const { handle: routeHandle } = useParams();
  const currentSlug = getProfileSlug(props.currentUser.handle);
  const targetSlug = routeHandle ? getProfileSlug(routeHandle) : currentSlug;

  return (
    <ProfilePageView
      key={targetSlug}
      {...props}
      routeHandle={routeHandle}
      currentSlug={currentSlug}
      targetSlug={targetSlug}
    />
  );
}

function ProfilePageView({
  routeHandle,
  currentSlug,
  targetSlug,
  currentUser,
  posts,
  friends,
  addedFriendSlugs = [],
  onToggleFriend,
  onSendFriendWish,
  onEditProfile,
  onChangeCover,
  onOpenCards,
  onReact,
  onGiftLixi,
  onAddComment,
  onToggleBookmark,
  onDeletePost,
  onSelectHashtag,
  onSharePost,
  onNotify,
}) {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("posts");
  const [sortBy, setSortBy] = useState("newest");
  const [showCoverPicker, setShowCoverPicker] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [friendSearch, setFriendSearch] = useState("");
  const [quickWishSent, setQuickWishSent] = useState(false);

  const isOwnProfile = !routeHandle || targetSlug === currentSlug;

  // Tổng hợp danh sách tất cả các tài khoản trong cộng đồng (để tìm bạn bè & hiển thị hồ sơ)
  const allAccounts = useMemo(() => {
    const map = new Map();
    map.set(currentSlug, {
      ...currentUser,
      slug: currentSlug,
      badge: "🏮 Chủ nhà Xuân 2027",
      hometown: currentUser.hometown || currentUser.location || "Việt Nam",
      work: currentUser.work || "Thành viên Tết Letters 2027",
      education: currentUser.education || "Cộng đồng Lập trình Web",
      relationship: currentUser.relationship || "Đang háo hức đón Tết Đinh Mùi",
      favoriteTet:
        currentUser.favoriteTet || "Viết thiệp chúc Tết, gieo quẻ & lì xì đầu năm",
      joined: "Xuân Đinh Mùi 2027",
      zodiacWish: "An khang thịnh vượng · Vạn sự như ý",
      followersCount: 168 + addedFriendSlugs.length,
      friendsCount: 24 + addedFriendSlugs.length,
      coverId: currentUser.coverId || "royal-lacquer",
    });

    Object.entries(USER_PROFILES).forEach(([slug, prof]) => {
      if (slug !== currentSlug) {
        map.set(slug, { ...prof, slug });
      }
    });

    // Bổ sung tài khoản lạ xuất hiện từ bài viết (nếu có)
    posts.forEach((post) => {
      const slug = getProfileSlug(post.handle || post.author);
      if (slug && !map.has(slug)) {
        map.set(slug, {
          slug,
          handle: post.handle || `@${slug}`,
          name: post.author,
          avatarText: post.avatarText || "XU",
          avatarBg: post.avatarBg || "#9E1B1E",
          avatarImage: post.avatarImage || "",
          coverId: "royal-lacquer",
          badge: "🌸 Bạn Xuân 2027",
          location: post.location || "Việt Nam",
          hometown: post.location || "Việt Nam",
          work: "Thành viên Tết Letters 2027",
          education: "Đang cập nhật",
          relationship: "Đón Tết sum vầy",
          favoriteTet: "Gửi lời chúc & lì xì đầu xuân",
          joined: "Xuân Đinh Mùi 2027",
          zodiacWish: "Chúc mừng năm mới Đinh Mùi 2027",
          bio: `Cùng đón Tết Đinh Mùi 2027 rộn ràng cùng ${post.author} tại Tết Letters! 🏮`,
          followersCount: 120,
          friendsCount: 68,
        });
      }
    });

    return Array.from(map.values());
  }, [currentUser, currentSlug, posts, addedFriendSlugs.length]);

  const profile = useMemo(() => {
    if (isOwnProfile) {
      return allAccounts.find((acc) => acc.slug === currentSlug);
    }
    return allAccounts.find((acc) => acc.slug === targetSlug) || null;
  }, [isOwnProfile, allAccounts, currentSlug, targetSlug]);

  // Các bài viết do tài khoản này đăng
  const userPosts = useMemo(() => {
    if (!profile) return [];
    const matched = posts.filter((post) => {
      const postSlug = getProfileSlug(post.handle || post.author);
      if (isOwnProfile) {
        return postSlug === currentSlug || post.author === currentUser.name;
      }
      return postSlug === profile.slug || post.author === profile.name;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === "popular") {
        const sumA = a.reactions.heart + a.reactions.lixi + a.reactions.flower + a.reactions.clap;
        const sumB = b.reactions.heart + b.reactions.lixi + b.reactions.flower + b.reactions.clap;
        return sumB - sumA;
      }
      if (sortBy === "lixi") {
        return (b.lixiReceived || 0) - (a.lixiReceived || 0);
      }
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
  }, [profile, posts, isOwnProfile, currentSlug, currentUser.name, sortBy]);

  const savedPosts = useMemo(
    () => (isOwnProfile ? posts.filter((p) => p.bookmarked) : []),
    [isOwnProfile, posts]
  );

  // Thống kê tổng tương tác và lì xì nhận được
  const stats = useMemo(() => {
    return userPosts.reduce(
      (acc, p) => {
        const reacts =
          (p.reactions?.heart || 0) +
          (p.reactions?.lixi || 0) +
          (p.reactions?.flower || 0) +
          (p.reactions?.clap || 0);
        return {
          totalReactions: acc.totalReactions + reacts,
          totalLixi: acc.totalLixi + (p.lixiReceived || 0),
        };
      },
      { totalReactions: 0, totalLixi: 0 }
    );
  }, [userPosts]);

  // Bộ sưu tập ảnh & tranh minh họa của người dùng
  const galleryItems = useMemo(() => {
    const items = [];
    userPosts.forEach((p) => {
      if (p.customImage) {
        items.push({
          id: `img-${p.id}`,
          kind: "image",
          src: p.customImage,
          alt: p.imageAlt || p.content.slice(0, 60),
          caption: p.content,
          time: p.time,
        });
      } else if (p.illustration && p.illustration !== "none") {
        items.push({
          id: `art-${p.id}`,
          kind: "illustration",
          illustration: p.illustration,
          alt: p.mood || "Tranh minh họa Tết 2027",
          caption: p.content,
          time: p.time,
        });
      }
    });
    return items;
  }, [userPosts]);

  // Danh sách bạn bè hiển thị trên trang (các thành viên khác trong cộng đồng)
  const profileFriends = useMemo(() => {
    if (!profile) return [];
    const list = allAccounts.filter((acc) => acc.slug !== profile.slug);
    const q = friendSearch.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.location.toLowerCase().includes(q) ||
        (f.handle || "").toLowerCase().includes(q)
    );
  }, [allAccounts, profile, friendSearch]);

  if (!profile) {
    return (
      <main className="tet-main">
        <section className="panel fb-not-found">
          <div className="empty-state__icon">🏮</div>
          <h1>Không tìm thấy trang cá nhân</h1>
          <p>Tài khoản “@{targetSlug}” chưa có trong sổ Xuân Đinh Mùi 2027.</p>
          <div className="fb-not-found__actions">
            <button type="button" className="btn-primary" onClick={() => navigate("/")}>
              Về bảng tin
            </button>
            <button type="button" className="btn-soft" onClick={() => navigate("/profile")}>
              Trang cá nhân của tôi
            </button>
          </div>
        </section>
      </main>
    );
  }

  const cover = getCoverPreset(profile.coverId);
  const isFriendAdded = addedFriendSlugs.includes(profile.slug);
  const suggestedFriendMatch = friends.find(
    (f) => getProfileSlug(f.handle || "") === profile.slug || f.name === profile.name
  );

  function handleCopyProfileLink() {
    const base = import.meta.env.BASE_URL || "/";
    const normalizedBase = base.endsWith("/") ? base : `${base}/`;
    const shareUrl = `${window.location.origin}${normalizedBase}profile/${profile.slug}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    onNotify?.(`📋 Đã chép liên kết trang cá nhân của ${profile.name}!`);
  }

  function handleSendGreeting() {
    if (suggestedFriendMatch && !suggestedFriendMatch.sentWish) {
      onSendFriendWish?.(suggestedFriendMatch.id);
    } else {
      onNotify?.(`🧧 Đã gửi lời chúc năm mới Đinh Mùi 2027 tới ${profile.name}!`);
    }
    setQuickWishSent(true);
  }

  function handlePickCover(presetId) {
    onChangeCover?.(presetId);
    setShowCoverPicker(false);
    onNotify?.("🌸 Đã đổi ảnh bìa trang cá nhân Tết 2027!");
  }

  const profileTabs = [
    { id: "posts", label: "Bài viết", icon: "🏮", count: userPosts.length },
    { id: "about", label: "Giới thiệu", icon: "📜" },
    { id: "friends", label: "Bạn bè", icon: "🌸", count: profileFriends.length },
    { id: "photos", label: "Ảnh & Thiệp", icon: "🖼️", count: galleryItems.length },
    ...(isOwnProfile
      ? [{ id: "saved", label: "Đã lưu", icon: "🔖", count: savedPosts.length }]
      : []),
  ];

  return (
    <main className="tet-main fb-profile-main">
      {/* KHỐI HEADER KIỂU FACEBOOK PHONG CÁCH TẾT: Ảnh bìa + Avatar + Thông tin + Thanh tab */}
      <section className="fb-hero-card">
        <div
          className="fb-cover"
          style={{ background: cover.gradient }}
          aria-label={`Ảnh bìa Xuân của ${profile.name}`}
        >
          {cover.image && (
            <img
              src={cover.image}
              alt={cover.label}
              className="fb-cover__img"
            />
          )}
          <div className="fb-cover__overlay" />

          {/* Trang trí câu đối / hoa mai trên ảnh bìa */}
          <div className="fb-cover__ribbon" aria-hidden="true">
            <span>✦ Xuân Đinh Mùi 2027 ✦</span>
          </div>
          <div className="fb-cover__blossoms" aria-hidden="true">
            <span>🏮</span>
            <span>🌼</span>
            <span>🌸</span>
          </div>
          {profile.zodiacWish && (
            <div className="fb-cover__motto">
              “{profile.zodiacWish}”
            </div>
          )}

          {isOwnProfile && (
            <div className="fb-cover__actions">
              <button
                type="button"
                className="fb-cover-btn"
                onClick={() => setShowCoverPicker((prev) => !prev)}
              >
                🖼️ Đổi ảnh bìa
              </button>
              {showCoverPicker && (
                <div className="fb-cover-picker" role="menu" aria-label="Chọn ảnh bìa Tết">
                  <div className="fb-cover-picker__head">
                    <strong>Chọn ảnh bìa Xuân 2027</strong>
                    <button
                      type="button"
                      className="link-btn"
                      onClick={() => setShowCoverPicker(false)}
                    >
                      Đóng
                    </button>
                  </div>
                  <div className="fb-cover-picker__grid">
                    {COVER_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        className={`fb-cover-option ${
                          profile.coverId === preset.id ? "fb-cover-option--active" : ""
                        }`}
                        style={{ background: preset.gradient }}
                        onClick={() => handlePickCover(preset.id)}
                      >
                        {preset.image && (
                          <img src={preset.image} alt={preset.label} />
                        )}
                        <span>{preset.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Phần Avatar chồng lên ảnh bìa + Tên + Số liệu + Nút thao tác */}
        <div className="fb-identity">
          <div className="fb-identity__left">
            <div className="fb-avatar-frame">
              <AvatarBadge
                src={profile.avatarImage}
                text={profile.avatarText}
                bg={profile.avatarBg}
                alt={profile.name}
                className="avatar-badge fb-avatar"
              />
              <span className="fb-avatar-charm" aria-hidden="true" title="Tài khoản Xuân 2027">
                🌸
              </span>
            </div>

            <div className="fb-identity__info">
              <div className="fb-name-row">
                <h1>{profile.name}</h1>
                <span className="fb-role-badge">{profile.badge}</span>
              </div>
              <p className="fb-handle">
                {profile.handle} · 📍 {profile.location}
              </p>
              <div className="fb-stats-inline">
                <span>
                  <strong>{profile.friendsCount}</strong> bạn bè
                </span>
                <span>•</span>
                <span>
                  <strong>{userPosts.length}</strong> bài viết
                </span>
                <span>•</span>
                <span>
                  <strong>{stats.totalReactions}</strong> lượt thích
                </span>
                <span>•</span>
                <span>
                  <strong>{formatVnd(stats.totalLixi)}</strong> lộc lì xì
                </span>
              </div>
              {/* Dải avatar bạn bè xếp chồng kiểu Facebook */}
              <div className="fb-friends-stack">
                <div className="fb-friends-stack__avatars">
                  {profileFriends.slice(0, 5).map((f) => (
                    <button
                      key={f.slug}
                      type="button"
                      className="fb-mini-avatar-btn"
                      title={f.name}
                      onClick={() => navigate(`/profile/${f.slug}`)}
                    >
                      <AvatarBadge
                        src={f.avatarImage}
                        text={f.avatarText}
                        bg={f.avatarBg}
                        alt={f.name}
                        className="avatar-badge avatar-badge--sm"
                      />
                    </button>
                  ))}
                </div>
                <small>Bạn bè đón Tết cùng nhau</small>
              </div>
            </div>
          </div>

          <div className="fb-identity__actions">
            {isOwnProfile ? (
              <>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => navigate("/create")}
                >
                  ➕ Đăng bài mới
                </button>
                <button
                  type="button"
                  className="btn-soft"
                  onClick={onEditProfile}
                >
                  ✏️ Chỉnh sửa hồ sơ
                </button>
                <button
                  type="button"
                  className="btn-gold-outline"
                  onClick={onOpenCards}
                >
                  ✉️ Tạo thiệp
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className={isFriendAdded ? "btn-soft" : "btn-primary"}
                  onClick={() => onToggleFriend?.(profile.slug, profile.name)}
                >
                  {isFriendAdded ? "✓ Đã là bạn bè" : "🤝 Kết bạn"}
                </button>
                <button
                  type="button"
                  className={`btn-lixi-gift fb-wish-btn ${
                    quickWishSent || suggestedFriendMatch?.sentWish ? "btn-soft-sm--done" : ""
                  }`}
                  onClick={handleSendGreeting}
                >
                  {quickWishSent || suggestedFriendMatch?.sentWish
                    ? "🌸 Đã gửi chúc Tết"
                    : "🧧 Chúc Tết"}
                </button>
                <button
                  type="button"
                  className="btn-soft"
                  onClick={handleCopyProfileLink}
                  title="Chép liên kết trang cá nhân"
                >
                  📋 Chép link
                </button>
              </>
            )}
          </div>
        </div>

        {/* Thanh tab điều hướng trang cá nhân kiểu Facebook */}
        <div className="fb-tabs-bar" role="tablist" aria-label="Mục trang cá nhân">
          {profileTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`fb-tab ${activeTab === tab.id ? "fb-tab--active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
              {typeof tab.count === "number" && (
                <small className="fb-tab__count">{tab.count}</small>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* NỘI DUNG CHÍNH THEO TAB */}
      {activeTab === "posts" && (
        <div className="fb-body-grid">
          {/* CỘT TRÁI: Giới thiệu + Ảnh nổi bật + Bạn bè */}
          <aside className="fb-side-col">
            <section className="panel fb-intro-card">
              <h2 className="panel-title">📜 Giới thiệu</h2>
              <p className="fb-intro-bio">{profile.bio}</p>
              <div className="fb-intro-motto">
                <span>🎊</span>
                <span>{profile.zodiacWish}</span>
              </div>
              <ul className="fb-intro-list">
                <li>
                  <span>💼</span>
                  <span>{profile.work}</span>
                </li>
                <li>
                  <span>🎓</span>
                  <span>Học tại <strong>{profile.education}</strong></span>
                </li>
                <li>
                  <span>📍</span>
                  <span>Đang sống tại <strong>{profile.location}</strong></span>
                </li>
                <li>
                  <span>🏡</span>
                  <span>Đến từ <strong>{profile.hometown}</strong></span>
                </li>
                <li>
                  <span>❤️</span>
                  <span>{profile.relationship}</span>
                </li>
                <li>
                  <span>🥟</span>
                  <span>Thích nhất: {profile.favoriteTet}</span>
                </li>
                <li>
                  <span>📅</span>
                  <span>Tham gia từ <strong>{profile.joined}</strong></span>
                </li>
              </ul>
              {isOwnProfile && (
                <button
                  type="button"
                  className="btn-soft btn-full"
                  onClick={onEditProfile}
                >
                  ✏️ Chỉnh sửa chi tiết
                </button>
              )}
            </section>

            {/* Khung xem nhanh Ảnh & Thiệp */}
            <section className="panel fb-mini-grid-card">
              <div className="panel-head-row">
                <h2 className="panel-title">🖼️ Ảnh & Thiệp</h2>
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => setActiveTab("photos")}
                >
                  Xem tất cả →
                </button>
              </div>
              {galleryItems.length === 0 ? (
                <p className="fb-empty-inline">Chưa có ảnh hoặc thiệp xuân nào.</p>
              ) : (
                <div className="fb-photo-grid-mini">
                  {galleryItems.slice(0, 6).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="fb-photo-thumb"
                      onClick={() => setLightboxItem(item)}
                      title="Nhấn để phóng to"
                    >
                      {item.kind === "image" ? (
                        <img src={item.src} alt={item.alt} />
                      ) : (
                        <FestiveIllustration type={item.illustration} compact />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </section>

            {/* Khung xem nhanh Bạn bè */}
            <section className="panel fb-mini-grid-card">
              <div className="panel-head-row">
                <h2 className="panel-title">🌸 Bạn bè</h2>
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => setActiveTab("friends")}
                >
                  Xem tất cả →
                </button>
              </div>
              <p className="fb-friends-sub">{profile.friendsCount} bạn bè đón Tết</p>
              <div className="fb-friend-grid-mini">
                {profileFriends.slice(0, 6).map((f) => (
                  <button
                    key={f.slug}
                    type="button"
                    className="fb-friend-mini-card"
                    onClick={() => navigate(`/profile/${f.slug}`)}
                  >
                    <div className="fb-friend-mini-card__img-wrap">
                      <AvatarBadge
                        src={f.avatarImage}
                        text={f.avatarText}
                        bg={f.avatarBg}
                        alt={f.name}
                        className="fb-friend-mini-card__avatar"
                      />
                    </div>
                    <span>{f.name}</span>
                  </button>
                ))}
              </div>
            </section>
          </aside>

          {/* CỘT PHẢI: Hộp đăng bài nhanh + Dòng thời gian bài viết */}
          <section className="fb-timeline-col">
            {isOwnProfile && (
              <div className="panel fb-quick-composer">
                <div className="fb-quick-composer__top">
                  <AvatarBadge
                    src={profile.avatarImage}
                    text={profile.avatarText}
                    bg={profile.avatarBg}
                    alt={profile.name}
                    className="avatar-badge avatar-badge--lg"
                  />
                  <button
                    type="button"
                    className="fb-quick-composer__input"
                    onClick={() => navigate("/create")}
                  >
                    {profile.name.split(" ").slice(-1)[0]} ơi, bạn đang chuẩn bị gì cho Tết Đinh Mùi 2027?
                  </button>
                </div>
                <div className="fb-quick-composer__actions">
                  <button
                    type="button"
                    className="fb-composer-shortcut"
                    onClick={() => navigate("/create")}
                  >
                    <span>✍️</span> Viết bài chúc Tết
                  </button>
                  <button
                    type="button"
                    className="fb-composer-shortcut"
                    onClick={onOpenCards}
                  >
                    <span>✉️</span> Thiết kế thiệp
                  </button>
                  <button
                    type="button"
                    className="fb-composer-shortcut"
                    onClick={() => navigate("/map")}
                  >
                    <span>📍</span> Check-in đường hoa
                  </button>
                </div>
              </div>
            )}

            <div className="panel fb-posts-header">
              <h2>🏮 Bài viết của {profile.name}</h2>
              <label className="sort-select">
                <span>Sắp xếp:</span>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="newest">Mới nhất</option>
                  <option value="popular">Nhiều tương tác</option>
                  <option value="lixi">Nhiều Lì Xì</option>
                </select>
              </label>
            </div>

            {userPosts.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state__icon">🧧</div>
                <h3>{profile.name} chưa đăng bài viết nào</h3>
                <p>
                  {isOwnProfile
                    ? "Hãy khai bút đầu xuân bằng một lời chúc thật ý nghĩa cho năm Đinh Mùi 2027 nhé!"
                    : `Hãy gửi lời chúc mừng năm mới để mở hàng tường nhà cho ${profile.name} nhé!`}
                </p>
                {isOwnProfile ? (
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => navigate("/create")}
                  >
                    ✍️ Đăng bài viết đầu tiên
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={handleSendGreeting}
                  >
                    🌸 Gửi lời chúc Tết ngay
                  </button>
                )}
              </div>
            ) : (
              <div className="feed-list">
                {userPosts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    currentUserName={currentUser.name}
                    onReact={onReact}
                    onGiftLixi={onGiftLixi}
                    onAddComment={onAddComment}
                    onToggleBookmark={onToggleBookmark}
                    onDeletePost={onDeletePost}
                    onSelectHashtag={(tag) => {
                      onSelectHashtag?.(tag);
                      navigate("/");
                    }}
                    onSharePost={onSharePost}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB GIỚI THIỆU */}
      {activeTab === "about" && (
        <section className="panel fb-about-card">
          <div className="fb-section-head">
            <h2>📜 Hồ sơ Xuân Đinh Mùi của {profile.name}</h2>
            {isOwnProfile && (
              <button type="button" className="btn-soft-sm" onClick={onEditProfile}>
                ✏️ Chỉnh sửa
              </button>
            )}
          </div>
          <div className="fb-about-grid">
            <article className="fb-about-block">
              <h3>🏮 Tổng quan</h3>
              <p>{profile.bio}</p>
              <div className="fb-about-row">
                <span>🎯 Danh hiệu Xuân:</span>
                <strong>{profile.badge}</strong>
              </div>
              <div className="fb-about-row">
                <span>✨ Lời nguyện ước 2027:</span>
                <strong>{profile.zodiacWish}</strong>
              </div>
              <div className="fb-about-row">
                <span>📅 Ngày tham gia:</span>
                <strong>{profile.joined}</strong>
              </div>
            </article>

            <article className="fb-about-block">
              <h3>💼 Công việc & Cuộc sống</h3>
              <div className="fb-about-row">
                <span>💼 Nghề nghiệp:</span>
                <strong>{profile.work}</strong>
              </div>
              <div className="fb-about-row">
                <span>🎓 Học vấn:</span>
                <strong>{profile.education}</strong>
              </div>
              <div className="fb-about-row">
                <span>📍 Nơi ở hiện tại:</span>
                <strong>{profile.location}</strong>
              </div>
              <div className="fb-about-row">
                <span>🏡 Quê quán:</span>
                <strong>{profile.hometown}</strong>
              </div>
              <div className="fb-about-row">
                <span>❤️ Tình trạng:</span>
                <strong>{profile.relationship}</strong>
              </div>
            </article>

            <article className="fb-about-block fb-about-block--full">
              <h3>🥟 Sở thích ngày Tết</h3>
              <p>{profile.favoriteTet}</p>
              <div className="fb-about-stats-row">
                <div className="fb-stat-pill">
                  <strong>{userPosts.length}</strong>
                  <span>Bài viết đã đăng</span>
                </div>
                <div className="fb-stat-pill">
                  <strong>{stats.totalReactions}</strong>
                  <span>Lượt tương tác nhận</span>
                </div>
                <div className="fb-stat-pill">
                  <strong>{formatVnd(stats.totalLixi)}</strong>
                  <span>Tổng lộc Lì Xì</span>
                </div>
                <div className="fb-stat-pill">
                  <strong>{profile.followersCount}</strong>
                  <span>Người theo dõi</span>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* TAB BẠN BÈ */}
      {activeTab === "friends" && (
        <section className="panel fb-friends-page">
          <div className="fb-section-head">
            <div>
              <h2>🌸 Bạn bè cộng đồng Tết 2027</h2>
              <p className="panel-sub">
                Nhấn vào bất kỳ tài khoản nào để ghé thăm trang cá nhân đón Xuân của họ!
              </p>
            </div>
            <input
              type="search"
              className="fb-friend-search"
              value={friendSearch}
              onChange={(e) => setFriendSearch(e.target.value)}
              placeholder="Tìm bạn bè theo tên, nơi ở..."
              aria-label="Tìm bạn bè"
            />
          </div>

          <div className="fb-friends-grid">
            {profileFriends.map((f) => {
              const isAdded = addedFriendSlugs.includes(f.slug);
              return (
                <article key={f.slug} className="fb-friend-card">
                  <button
                    type="button"
                    className="fb-friend-card__main"
                    onClick={() => navigate(`/profile/${f.slug}`)}
                  >
                    <AvatarBadge
                      src={f.avatarImage}
                      text={f.avatarText}
                      bg={f.avatarBg}
                      alt={f.name}
                      className="avatar-badge avatar-badge--xl"
                    />
                    <div className="fb-friend-card__info">
                      <strong>{f.name}</strong>
                      <small>{f.handle}</small>
                      <span className="fb-friend-card__loc">📍 {f.location}</span>
                      <span className="fb-friend-card__badge">{f.badge}</span>
                    </div>
                  </button>
                  <div className="fb-friend-card__actions">
                    <button
                      type="button"
                      className="btn-primary btn-sm"
                      onClick={() => navigate(`/profile/${f.slug}`)}
                    >
                      Xem trang
                    </button>
                    {f.slug !== currentSlug && (
                      <button
                        type="button"
                        className={`btn-soft-sm ${isAdded ? "btn-soft-sm--done" : ""}`}
                        onClick={() => onToggleFriend?.(f.slug, f.name)}
                      >
                        {isAdded ? "Bạn bè ✓" : "Kết bạn"}
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB ẢNH & THIỆP */}
      {activeTab === "photos" && (
        <section className="panel fb-photos-page">
          <div className="fb-section-head">
            <h2>🖼️ Ảnh & Thiệp Xuân của {profile.name}</h2>
            <span className="panel-sub">{galleryItems.length} kỷ niệm</span>
          </div>

          {galleryItems.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon">🖼️</div>
              <h3>Chưa có ảnh hoặc tranh minh họa nào</h3>
              <p>Khi {profile.name} đăng bài kèm ảnh hoặc thiệp minh họa, ảnh sẽ xuất hiện tại đây.</p>
            </div>
          ) : (
            <div className="fb-photo-grid-full">
              {galleryItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="fb-photo-tile"
                  onClick={() => setLightboxItem(item)}
                >
                  {item.kind === "image" ? (
                    <img src={item.src} alt={item.alt} />
                  ) : (
                    <FestiveIllustration type={item.illustration} compact />
                  )}
                  <span className="fb-photo-tile__caption">{item.time}</span>
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB ĐÃ LƯU (CHỈ TRANG CỦA MÌNH) */}
      {activeTab === "saved" && isOwnProfile && (
        <section className="fb-saved-section">
          <div className="panel fb-posts-header">
            <h2>🔖 Bài viết đã lưu của bạn</h2>
            <span>{savedPosts.length} bài viết</span>
          </div>
          {savedPosts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon">🔖</div>
              <h3>Chưa lưu bài viết nào</h3>
              <p>Nhấn biểu tượng lưu trên bảng tin để cất giữ những lời chúc Tết hay nhất nhé!</p>
            </div>
          ) : (
            <div className="feed-list">
              {savedPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  currentUserName={currentUser.name}
                  onReact={onReact}
                  onGiftLixi={onGiftLixi}
                  onAddComment={onAddComment}
                  onToggleBookmark={onToggleBookmark}
                  onDeletePost={onDeletePost}
                  onSelectHashtag={(tag) => {
                    onSelectHashtag?.(tag);
                    navigate("/");
                  }}
                  onSharePost={onSharePost}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {/* LIGHTBOX XEM ẢNH / THIỆP PHÓNG TO */}
      {lightboxItem && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh kỷ niệm Tết"
          onClick={() => setLightboxItem(null)}
        >
          <div className="fb-lightbox" onClick={(e) => e.stopPropagation()}>
            <div className="fb-lightbox__head">
              <strong>{profile.name} · {lightboxItem.time}</strong>
              <button
                type="button"
                className="modal-close"
                onClick={() => setLightboxItem(null)}
                aria-label="Đóng"
              >
                ✕
              </button>
            </div>
            <div className="fb-lightbox__media">
              {lightboxItem.kind === "image" ? (
                <img src={lightboxItem.src} alt={lightboxItem.alt} />
              ) : (
                <FestiveIllustration type={lightboxItem.illustration} />
              )}
            </div>
            <p className="fb-lightbox__caption">{lightboxItem.caption}</p>
          </div>
        </div>
      )}
    </main>
  );
}

export default ProfilePage;
