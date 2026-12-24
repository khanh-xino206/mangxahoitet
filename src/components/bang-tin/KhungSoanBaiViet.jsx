// Khung soạn bài viết mới: nhập nội dung, gắn hashtag, tùy chọn chủ đề/tâm trạng/thiệp, tải ảnh và xem trước trực tiếp
import { useRef, useState } from "react";
import {
  CARD_THEMES,
  CATEGORIES,
  ILLUSTRATION_PRESETS,
  MOODS,
} from "../../data/duLieuTet2027";
import AvatarBadge from "../dung-chung/AnhDaiDien";
import FestiveIllustration from "../dung-chung/TranhMinhHoaTet";

const QUICK_TAGS = ["#TetDinhMui2027", "#ChucTet2027", "#29ChapVeNha", "#LiXiOnline"];

function PostComposer({ currentUser, onCreatePost, inputRef }) {
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("moments");
  const [mood, setMood] = useState(`${MOODS[0].emoji} ${MOODS[0].label}`);
  const [cardTheme, setCardTheme] = useState("classic");
  const [illustration, setIllustration] = useState("none");
  const [customImage, setCustomImage] = useState("");
  const [expanded, setExpanded] = useState(false);
  const fileRef = useRef(null);

  const postCategories = CATEGORIES.filter((c) => c.id !== "all");
  const selectedCategory = postCategories.find((c) => c.id === category);

// Chèn nhanh hashtag vào cuối nội dung bài viết
  function handleAppendTag(tag) {
    setContent((prev) => (prev.trim() ? `${prev.trim()} ${tag}` : `${tag} `));
    setExpanded(true);
  }

  // Đọc tệp ảnh tải lên (giới hạn 1.5MB) thành Data URL để đính kèm vào bài viết
  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      alert("Vui lòng chọn ảnh nhẹ hơn 1.5MB để lưu mượt trên trình duyệt.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setCustomImage(reader.result);
        setIllustration("none");
        setExpanded(true);
      }
    };
    reader.readAsDataURL(file);
  }

  // Xác thực nội dung, gửi dữ liệu bài viết mới lên App và đặt lại form soạn thảo
  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = content.trim();
    if (!trimmed) return;

    const succeeded = await onCreatePost({
      content: trimmed,
      category,
      mood,
      cardTheme,
      illustration: customImage ? "none" : illustration,
      customImage: customImage || "",
    });

    if (!succeeded) return;

    setContent("");
    setCustomImage("");
    setIllustration("none");
    setCardTheme("classic");
    setExpanded(false);
    if (fileRef.current) fileRef.current.value = "";
  }

  const showLivePreview =
    expanded || Boolean(customImage) || illustration !== "none" || cardTheme !== "classic";

  return (
    <form className={`composer-card composer-card--${cardTheme}`} onSubmit={handleSubmit}>
      <div className="composer-card__top">
        <AvatarBadge
          src={currentUser.avatarImage}
          text={currentUser.avatarText}
          bg={currentUser.avatarBg}
          alt={currentUser.name}
        />
        <textarea
          ref={inputRef}
          rows={expanded ? 3 : 2}
          value={content}
          onFocus={() => setExpanded(true)}
          onChange={(e) => setContent(e.target.value)}
          placeholder={`${currentUser.name} ơi, chia sẻ không khí chuẩn bị Tết Đinh Mùi 2027 nhé...`}
          aria-label="Nội dung bài viết Tết 2027"
        />
      </div>

      {/* Tùy chọn mở rộng: gắn hashtag nhanh, chủ đề, tâm trạng, nền thiệp và tranh minh họa */}
      {expanded && (
        <>
          <div className="composer-quick-tags">
            <span>Gắn thẻ nhanh:</span>
            {QUICK_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                className="tag-chip"
                onClick={() => handleAppendTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="composer-options">
            <label>
              <span>Chủ đề</span>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {postCategories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.icon} {c.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>Tâm trạng Xuân</span>
              <select value={mood} onChange={(e) => setMood(e.target.value)}>
                {MOODS.map((m) => {
                  const val = `${m.emoji} ${m.label}`;
                  return (
                    <option key={m.id} value={val}>
                      {val}
                    </option>
                  );
                })}
              </select>
            </label>

            <label>
              <span>Nền thiệp</span>
              <select value={cardTheme} onChange={(e) => setCardTheme(e.target.value)}>
                {CARD_THEMES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>Tranh minh họa Tết</span>
              <select
                value={illustration}
                onChange={(e) => {
                  setIllustration(e.target.value);
                  if (e.target.value !== "none") setCustomImage("");
                }}
              >
                {ILLUSTRATION_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </>
      )}

      {/* Khung xem trước trực tiếp bài viết trước khi đăng */}
      {showLivePreview && (
        <div
          className={`composer-live-preview post-card post-card--${cardTheme}`}
          aria-label="Xem trước bài viết"
        >
          <div className="composer-live-preview__badge">
            <span>👁️ Xem trước bài viết</span>
            {selectedCategory && (
              <span className="category-pill">
                {selectedCategory.icon} {selectedCategory.label}
              </span>
            )}
          </div>

          <div className="composer-live-preview__head">
            <AvatarBadge
              src={currentUser.avatarImage}
              text={currentUser.avatarText}
              bg={currentUser.avatarBg}
              alt={currentUser.name}
              className="avatar-badge avatar-badge--sm"
            />
            <div>
              <div className="post-card__author-line">
                <strong>{currentUser.name}</strong>
                {mood && <span className="mood-pill">{mood}</span>}
              </div>
              <small className="composer-live-preview__meta">
                {currentUser.handle} · 📍 {currentUser.location} · Vừa xong
              </small>
            </div>
          </div>

          <p className={`composer-live-preview__text ${!content.trim() ? "is-placeholder" : ""}`}>
            {content.trim() || "Nội dung lời chúc Xuân Đinh Mùi 2027 của bạn sẽ hiển thị tại đây..."}
          </p>

          {customImage && (
            <div className="composer-preview">
              <img src={customImage} alt="Ảnh đính kèm" />
              <button
                type="button"
                className="composer-preview__remove"
                onClick={() => {
                  setCustomImage("");
                  if (fileRef.current) fileRef.current.value = "";
                }}
              >
                ✕ Bỏ ảnh
              </button>
            </div>
          )}

          {!customImage && illustration !== "none" && (
            <div className="composer-preview">
              <FestiveIllustration type={illustration} compact />
            </div>
          )}
        </div>
      )}

      <div className="composer-footer">
        <div className="composer-footer__left">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            id="post-image-upload"
            className="sr-only"
            onChange={handleFileChange}
          />
          <label htmlFor="post-image-upload" className="btn-soft">
            🖼️ Tải ảnh
          </label>
          <button
            type="button"
            className={`btn-soft ${expanded ? "btn-soft--active" : ""}`}
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            title="Mở hoặc thu gọn tùy chọn thiệp và xem trước"
          >
            {expanded ? "🔼 Thu gọn" : "🎨 Tùy chọn & Xem trước"}
          </button>
        </div>

        <button
          type="submit"
          className="btn-primary"
          disabled={!content.trim()}
        >
          🏮 Đăng lên Bảng tin
        </button>
      </div>
    </form>
  );
}

export default PostComposer;
