// Khung soạn bài viết mới: nhập nội dung, tự tạo & gắn hashtag, tùy chọn chủ đề/tâm trạng/thiệp, tải ảnh và xem trước trực tiếp
import { useRef, useState } from "react";
import {
  CARD_THEMES,
  CATEGORIES,
  ILLUSTRATION_PRESETS,
  MOODS,
  TRENDING_HASHTAGS,
} from "../../data/duLieuTet2027";
import AvatarBadge from "../dung-chung/AnhDaiDien";
import FestiveIllustration from "../dung-chung/TranhMinhHoaTet";

// Chuẩn hóa chuỗi người dùng nhập thành hashtag hợp lệ (hỗ trợ tiếng Việt có dấu, không khoảng trắng)
function normalizeHashtag(raw) {
  const cleaned = raw
    .trim()
    .replace(/^#+/, "")
    .replace(/\s+/g, "")
    .replace(/[^A-Za-z0-9_À-ỹ]/g, "");
  return cleaned ? `#${cleaned}` : "";
}

function PostComposer({ currentUser, onCreatePost, inputRef }) {
  const [content, setContent] = useState("");
  const [hashtags, setHashtags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const [tagHint, setTagHint] = useState("");
  const [category, setCategory] = useState("moments");
  const [mood, setMood] = useState(`${MOODS[0].emoji} ${MOODS[0].label}`);
  const [cardTheme, setCardTheme] = useState("classic");
  const [illustration, setIllustration] = useState("none");
  const [customImage, setCustomImage] = useState("");
  const [expanded, setExpanded] = useState(false);
  const fileRef = useRef(null);

  const postCategories = CATEGORIES.filter((c) => c.id !== "all");
  const selectedCategory = postCategories.find((c) => c.id === category);

  // Kiểm tra hashtag đã có trong danh sách hay chưa (không phân biệt hoa/thường)
  function hasHashtag(list, tag) {
    return list.some((item) => item.toLowerCase() === tag.toLowerCase());
  }

  // Thêm một hoặc nhiều hashtag mới (hỗ trợ nhập cách nhau bằng dấu phẩy hoặc khoảng trắng)
  function handleAddCustomTag(rawText = tagInput) {
    const tokens = rawText
      .split(/[,\s]+/)
      .map(normalizeHashtag)
      .filter(Boolean);

    if (tokens.length === 0) {
      setTagHint("Hãy nhập chữ hoặc số để tạo hashtag (vd: DuXuan2027).");
      return;
    }

    setHashtags((prev) => {
      const next = [...prev];
      let addedCount = 0;
      let duplicateCount = 0;
      tokens.forEach((tag) => {
        if (hasHashtag(next, tag)) {
          duplicateCount += 1;
        } else if (next.length < 10) {
          next.push(tag);
          addedCount += 1;
        }
      });
      if (addedCount > 0) {
        setTagHint("");
      } else if (next.length >= 10) {
        setTagHint("Tối đa 10 hashtag cho mỗi bài viết nhé.");
      } else if (duplicateCount > 0) {
        setTagHint("Hashtag này đã được gắn rồi.");
      }
      return next;
    });

    setTagInput("");
    setExpanded(true);
  }

  // Bật/tắt hashtag gợi ý
  function handleToggleSuggestedTag(tag) {
    setTagHint("");
    setHashtags((prev) => {
      if (hasHashtag(prev, tag)) {
        return prev.filter((item) => item.toLowerCase() !== tag.toLowerCase());
      }
      if (prev.length >= 10) {
        setTagHint("Tối đa 10 hashtag cho mỗi bài viết nhé.");
        return prev;
      }
      return [...prev, tag];
    });
    setExpanded(true);
  }

  // Xóa một hashtag đã chọn
  function handleRemoveTag(tagToRemove) {
    setHashtags((prev) => prev.filter((tag) => tag !== tagToRemove));
    setTagHint("");
  }

  // Nhấn Enter hoặc dấu phẩy trong ô hashtag để thêm ngay (không gửi form bài viết)
  function handleTagInputKeyDown(e) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      handleAddCustomTag();
    } else if (e.key === "Backspace" && !tagInput && hashtags.length > 0) {
      setHashtags((prev) => prev.slice(0, -1));
    }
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

  // Ghép các hashtag chưa có sẵn trong nội dung để đảm bảo bài đăng hiển thị và lọc được hashtag
  function buildFinalContent(baseText, tagsList) {
    const lowerBase = baseText.toLowerCase();
    const missingTags = tagsList.filter(
      (tag) => !new RegExp(`(^|\\s)${tag.toLowerCase()}(?=$|[\\s.,!?])`, "i").test(lowerBase)
    );
    if (missingTags.length === 0) return baseText;
    return `${baseText}\n${missingTags.join(" ")}`;
  }

  // Xác thực nội dung, gửi dữ liệu bài viết mới lên App và đặt lại form soạn thảo
  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = content.trim();
    if (!trimmed) return;

    // Nếu người dùng còn chữ trong ô tạo hashtag chưa bấm Thêm thì gộp luôn khi đăng
    let finalTags = [...hashtags];
    if (tagInput.trim()) {
      tagInput
        .split(/[,\s]+/)
        .map(normalizeHashtag)
        .filter(Boolean)
        .forEach((tag) => {
          if (!hasHashtag(finalTags, tag) && finalTags.length < 10) {
            finalTags.push(tag);
          }
        });
    }

    const finalContent = buildFinalContent(trimmed, finalTags);

    const succeeded = await onCreatePost({
      content: finalContent,
      category,
      mood,
      cardTheme,
      illustration: customImage ? "none" : illustration,
      customImage: customImage || "",
    });

    if (!succeeded) return;

    setContent("");
    setHashtags([]);
    setTagInput("");
    setTagHint("");
    setCustomImage("");
    setIllustration("none");
    setCardTheme("classic");
    setExpanded(false);
    if (fileRef.current) fileRef.current.value = "";
  }

  const showLivePreview =
    expanded ||
    hashtags.length > 0 ||
    Boolean(customImage) ||
    illustration !== "none" ||
    cardTheme !== "classic";

  const previewText = content.trim()
    ? buildFinalContent(content.trim(), hashtags)
    : hashtags.length > 0
      ? hashtags.join(" ")
      : "Nội dung lời chúc Xuân Đinh Mùi 2027 của bạn sẽ hiển thị tại đây...";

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

      {/* Khu vực tạo & quản lý hashtag */}
      <div className="composer-hashtags-box">
        <div className="composer-hashtags-box__head">
          <span className="composer-hashtags-box__title">🏷️ Tạo hashtag cho bài viết</span>
          <small className="composer-hashtags-box__count">{hashtags.length} / 10</small>
        </div>

        <div className="composer-tag-input-row">
          <div className="composer-tag-input-wrap">
            <span className="composer-tag-hash" aria-hidden="true">#</span>
            <input
              type="text"
              value={tagInput}
              onChange={(e) => {
                setTagInput(e.target.value);
                if (tagHint) setTagHint("");
              }}
              onKeyDown={handleTagInputKeyDown}
              placeholder="Nhập hashtag của bạn (vd: DuXuan2027, BanhTet...)"
              aria-label="Tạo hashtag mới"
              maxLength={40}
            />
          </div>
          <button
            type="button"
            className="btn-soft composer-tag-add-btn"
            onClick={() => handleAddCustomTag()}
            disabled={!tagInput.trim()}
          >
            + Thêm thẻ
          </button>
        </div>

        {tagHint && (
          <p className="composer-tag-hint" role="status">
            {tagHint}
          </p>
        )}

        {hashtags.length > 0 && (
          <div className="composer-selected-tags" aria-label="Hashtag đã gắn">
            {hashtags.map((tag) => (
              <span key={tag} className="composer-tag-chip">
                <span>{tag}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveTag(tag)}
                  aria-label={`Bỏ hashtag ${tag}`}
                  title={`Bỏ ${tag}`}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}

        <div className="composer-quick-tags">
          <span>Gợi ý xu hướng:</span>
          {TRENDING_HASHTAGS.map((tag) => {
            const active = hasHashtag(hashtags, tag);
            return (
              <button
                key={tag}
                type="button"
                className={`tag-chip ${active ? "tag-chip--active" : ""}`}
                onClick={() => handleToggleSuggestedTag(tag)}
                aria-pressed={active}
              >
                {active ? `✓ ${tag}` : tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tùy chọn mở rộng: chủ đề, tâm trạng, nền thiệp và tranh minh họa */}
      {expanded && (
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
            {previewText}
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
