// Khu vực bảng tin: thanh tiêu đề + sắp xếp, thanh trạng thái bộ lọc và danh sách thẻ bài viết
import PostCard from "./TheBaiViet";

function NewsFeed({
  posts,
  totalCount,
  sortBy,
  onSortChange,
  activeCategory,
  searchQuery,
  likedOnly,
  onLikedOnlyChange,
  onlySaved,
  onClearFilters,
  currentUserName,
  onReact,
  onGiftLixi,
  onAddComment,
  onToggleBookmark,
  onDeletePost,
  onSelectHashtag,
  onSharePost,
}) {
  const hasFilter =
    activeCategory !== "all" || searchQuery.trim() !== "" || likedOnly || onlySaved;

  return (
    <section className="feed-section" aria-label="Bảng tin Tết 2027">
      {/* Thanh công cụ hiển thị số lượng bài viết và tùy chọn sắp xếp (mới nhất / tương tác / lì xì) */}
      <div className="feed-toolbar">
        <div className="feed-toolbar__title">
          <h2>
            {onlySaved ? "🔖 Bài viết đã lưu" : "🏮 Bảng tin Xuân Đinh Mùi"}
          </h2>
          <span>
            Hiển thị {posts.length} / {totalCount} bài viết
          </span>
        </div>

        <div className="feed-toolbar__controls">
          <label className="sort-select">
            <span>Sắp xếp:</span>
            <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
              <option value="newest">Mới nhất</option>
              <option value="popular">Nhiều tương tác</option>
              <option value="lixi">Nhiều Lì Xì nhất</option>
            </select>
          </label>
          <label className="liked-filter">
            <input
              type="checkbox"
              checked={likedOnly}
              onChange={(e) => onLikedOnlyChange(e.target.checked)}
            />
            Chỉ xem bài đã thích
          </label>
        </div>
      </div>

      {/* Hiển thị các bộ lọc đang áp dụng kèm nút xóa nhanh bộ lọc */}
      {hasFilter && (
        <div className="active-filter-bar">
          <span>
            Đang lọc:
            {onlySaved && <strong> Đã lưu</strong>}
            {activeCategory !== "all" && <strong> Chủ đề ({activeCategory})</strong>}
            {likedOnly && <strong> Đã thích</strong>}
            {searchQuery.trim() && <strong> “{searchQuery.trim()}”</strong>}
          </span>
          <button type="button" className="link-btn" onClick={onClearFilters}>
            Xóa bộ lọc ✕
          </button>
        </div>
      )}

      {/* Trạng thái rỗng khi không có bài viết khớp hoặc danh sách bài viết */}
      {posts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state__icon">🏮</div>
          <h3>Chưa tìm thấy bài viết nào</h3>
          <p>
            Hãy thử đổi từ khóa tìm kiếm, chọn chủ đề khác hoặc viết bài chúc Tết 2027 đầu tiên!
          </p>
          {/* Hiển thị các bộ lọc đang áp dụng kèm nút xóa nhanh bộ lọc */}
      {hasFilter && (
            <button type="button" className="btn-primary" onClick={onClearFilters}>
              Xem toàn bộ bảng tin
            </button>
          )}
        </div>
      ) : (
        <div className="feed-list">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              currentUserName={currentUserName}
              onReact={onReact}
              onGiftLixi={onGiftLixi}
              onAddComment={onAddComment}
              onToggleBookmark={onToggleBookmark}
              onDeletePost={onDeletePost}
              onSelectHashtag={onSelectHashtag}
              onSharePost={onSharePost}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default NewsFeed;
