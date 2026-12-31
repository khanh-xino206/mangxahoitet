// Thẻ hiển thị một bài viết: thông tin tác giả, nội dung gắn hashtag, media, tương tác, mừng tuổi và bình luận
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CATEGORIES,
  getProfileHandleByName,
  getProfileSlug,
} from "../../data/duLieuTet2027";
import AvatarBadge from "../dung-chung/AnhDaiDien";
import FestiveIllustration from "../dung-chung/TranhMinhHoaTet";

// Danh sách các loại biểu cảm hỗ trợ trên bài viết
const REACTION_ITEMS = [
  { key: "heart", emoji: "❤️", label: "Yêu thích" },
  { key: "lixi", emoji: "🧧", label: "Thả Lì Xì" },
  { key: "flower", emoji: "🌸", label: "Hoa Xuân" },
  { key: "clap", emoji: "👏", label: "Vỗ tay" },
];

// Các câu chúc gợi ý nhanh trong khung bình luận
const QUICK_COMMENTS = [
  "Chúc mừng năm mới Đinh Mùi 2027! 🧧",
  "Vạn sự như ý, an khang thịnh vượng! 🌸",
  "Đỉnh quá, cho xin vía may mắn nha! ✨",
];

// Định dạng số tiền sang đơn vị tiền tệ Việt Nam (đ)
function formatVnd(amount) {
  return `${amount.toLocaleString("vi-VN")}đ`;
}

// Tách nội dung bài viết để biến các #hashtag thành nút bấm lọc nhanh
function renderContentWithHashtags(text, onSelectHashtag) {
  const parts = text.split(/(#[A-Za-z0-9_À-ỹ]+)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("#") && part.length > 1) {
      return (
        <button
          key={idx}
          type="button"
          className="inline-hashtag"
          onClick={() => onSelectHashtag(part)}
        >
          {part}
        </button>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function PostCard({
  post,
  currentUserName,
  onReact,
  onGiftLixi,
  onAddComment,
  onToggleBookmark,
  onDeletePost,
  onSelectHashtag,
  onSharePost,
}) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [expanded, setExpanded] = useState(false);
  const isLongPost = post.content.length > 120;
  const visibleContent =
    expanded || !isLongPost ? post.content : `${post.content.slice(0, 120)}...`;

  const categoryInfo = CATEGORIES.find((c) => c.id === post.category);
  const totalReactions =
    post.reactions.heart +
    post.reactions.lixi +
    post.reactions.flower +
    post.reactions.clap;

  const isOwnPost = post.author === currentUserName;
  const authorHandle = post.handle || getProfileHandleByName(post.author);
  const authorProfilePath = authorHandle ? `/profile/${getProfileSlug(authorHandle)}` : "/profile";

  // Gửi bình luận mới và tự động mở khung danh sách bình luận
  function handleCommentSubmit(e) {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;
    onAddComment(post.id, trimmed);
    setCommentText("");
    setShowComments(true);
  }

  return (
    <article className={`post-card post-card--${post.cardTheme || "classic"}`}>
      {/* Phần đầu thẻ: tác giả, tâm trạng, chủ đề, nút lưu và xóa bài (nếu là bài của mình) */}
      <header className="post-card__header">
        <div className="post-card__author-wrap">
          <Link
            to={authorProfilePath}
            className="author-profile-link author-profile-link--avatar"
            title={`Xem trang cá nhân của ${post.author}`}
          >
            <AvatarBadge
              src={post.avatarImage}
              text={post.avatarText}
              bg={post.avatarBg}
              alt={post.author}
              className="avatar-badge avatar-badge--lg"
            />
          </Link>
          <div>
            <div className="post-card__author-line">
              <Link
                to={authorProfilePath}
                className="author-profile-link"
                title={`Xem trang cá nhân của ${post.author}`}
              >
                <strong>{post.author}</strong>
              </Link>
              {post.featured && <span className="featured-pill">🔥 Nổi bật</span>}
              {post.mood && <span className="mood-pill">{post.mood}</span>}
            </div>
            <div className="post-card__meta">
              <Link to={authorProfilePath} className="author-handle-link">
                {post.handle}
              </Link>
              <span>·</span>
              <span>📍 {post.location}</span>
              <span>·</span>
              <span>{post.time}</span>
            </div>
          </div>
        </div>

        <div className="post-card__top-actions">
          {categoryInfo && (
            <span className="category-pill">
              {categoryInfo.icon} {categoryInfo.label}
            </span>
          )}
          <button
            type="button"
            className={`icon-btn ${post.bookmarked ? "icon-btn--saved" : ""}`}
            onClick={() => onToggleBookmark(post.id)}
            title={post.bookmarked ? "Bỏ lưu bài viết" : "Lưu bài viết"}
          >
            {post.bookmarked ? "🔖" : "📑"}
          </button>
          {isOwnPost && (
            <button
              type="button"
              className="icon-btn icon-btn--danger"
              onClick={() => onDeletePost(post.id)}
              title="Xóa bài viết"
            >
              🗑️
            </button>
          )}
        </div>
      </header>

      <div className="post-card__body">
        <p className="post-card__text">
          {renderContentWithHashtags(visibleContent, onSelectHashtag)}
        </p>
        {isLongPost && (
          <button
            type="button"
            className="btn-soft-sm post-card__expand"
            aria-expanded={expanded}
            onClick={() => setExpanded((isExpanded) => !isExpanded)}
          >
            {expanded ? "Thu gọn" : "Xem thêm"}
          </button>
        )}

        {post.customImage && (
          <div className="post-card__media">
            <img
              src={post.customImage}
              alt={post.imageAlt || `Ảnh bài viết của ${post.author}`}
            />
          </div>
        )}

        {!post.customImage && post.illustration && post.illustration !== "none" && (
          <div className="post-card__media">
            <FestiveIllustration type={post.illustration} />
          </div>
        )}
      </div>

      {/* Thống kê lượt tương tác, tổng tiền lì xì nhận được và số bình luận */}
      <div className="post-card__stats">
        <span>✨ {totalReactions} lượt tương tác</span>
        <div className="post-card__stats-right">
          <span>🧧 Đã nhận {formatVnd(post.lixiReceived || 0)}</span>
          <button
            type="button"
            className="link-btn"
            onClick={() => setShowComments((prev) => !prev)}
          >
            💬 {post.comments.length} bình luận
          </button>
        </div>
      </div>

      {/* Thanh hành động: thả cảm xúc, mừng tuổi 20.270đ, mở bình luận và sao chép lời chúc */}
      <div className="post-card__actions">
        <div className="reaction-group">
          {REACTION_ITEMS.map((item) => {
            const active = post.userReaction === item.key;
            return (
              <button
                key={item.key}
                type="button"
                className={`reaction-btn ${active ? "reaction-btn--active" : ""}`}
                onClick={() => onReact(post.id, item.key)}
                title={item.label}
              >
                <span>{item.emoji}</span>
                <span>{post.reactions[item.key]}</span>
              </button>
            );
          })}
        </div>

        <div className="post-card__secondary-actions">
          <button
            type="button"
            className="btn-lixi-gift"
            onClick={() => onGiftLixi(post.id)}
            title="Gửi lì xì may mắn 20.270đ (lộc 2027)"
          >
            🧧 Mừng tuổi
          </button>
          <button
            type="button"
            className="btn-soft-sm"
            onClick={() => setShowComments((prev) => !prev)}
          >
            💬 Bình luận
          </button>
          <button
            type="button"
            className="btn-soft-sm"
            onClick={() => onSharePost(post)}
          >
            📤 Chép lời chúc
          </button>
        </div>
      </div>

      {/* Khung bình luận có thể đóng/mở kèm gợi ý câu chúc nhanh */}
      {showComments && (
        <div className="comments-box">
          {post.comments.length > 0 ? (
            <ul className="comments-list">
              {post.comments.map((cmt) => {
                const cmtHandle = cmt.handle || getProfileHandleByName(cmt.author);
                const cmtPath = cmtHandle ? `/profile/${getProfileSlug(cmtHandle)}` : "/profile";
                return (
                  <li key={cmt.id} className="comment-item">
                    <Link
                      to={cmtPath}
                      className="author-profile-link author-profile-link--avatar"
                      title={`Xem trang cá nhân của ${cmt.author}`}
                    >
                      <AvatarBadge
                        src={cmt.avatarImage}
                        text={cmt.avatarText}
                        bg={cmt.avatarBg}
                        alt={cmt.author}
                        className="avatar-badge avatar-badge--sm"
                      />
                    </Link>
                    <div className="comment-item__bubble">
                      <div className="comment-item__head">
                        <Link to={cmtPath} className="author-profile-link">
                          <strong>{cmt.author}</strong>
                        </Link>
                        <span>{cmt.time}</span>
                      </div>
                      <p>{cmt.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="comments-empty">Chưa có bình luận nào. Hãy mở hàng lời chúc đầu tiên nhé! 🌸</p>
          )}

          <div className="quick-comments">
            {QUICK_COMMENTS.map((qc, idx) => (
              <button
                key={idx}
                type="button"
                className="tag-chip"
                onClick={() => onAddComment(post.id, qc)}
              >
                {qc}
              </button>
            ))}
          </div>

          <form className="comment-form" onSubmit={handleCommentSubmit}>
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Viết bình luận chúc Tết 2027..."
              aria-label="Viết bình luận"
            />
            <button type="submit" className="btn-primary btn-sm" disabled={!commentText.trim()}>
              Gửi
            </button>
          </form>
        </div>
      )}
    </article>
  );
}

export default PostCard;
