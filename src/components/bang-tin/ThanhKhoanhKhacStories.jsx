// Thanh Khoảnh khắc Xuân (Stories): hiển thị danh sách tin ngắn và modal xem tự chuyển trang kèm tương tác
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProfileHandleByName, getProfileSlug } from "../../data/duLieuTet2027";
import AvatarBadge from "../dung-chung/AnhDaiDien";
import FestiveIllustration from "../dung-chung/TranhMinhHoaTet";

const STORY_DURATION_MS = 5500;
const QUICK_STORY_WISHES = [
  "Chúc mừng năm mới! 🧧",
  "Vạn sự như ý! 🌸",
  "An khang thịnh vượng! ✨",
];

function StoriesBar({ stories, currentUser, onOpenComposer, onNotify }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [likedStories, setLikedStories] = useState({});
  const [storyWishText, setStoryWishText] = useState("");
  const [sentWishByStory, setSentWishByStory] = useState({});

  const activeStory = activeIndex !== null ? stories[activeIndex] : null;

  // Các hàm điều khiển mở, đóng và chuyển qua lại giữa các khoảnh khắc
  const openStory = useCallback((idx) => {
    setActiveIndex(idx);
    setProgress(0);
    setIsPaused(false);
    setStoryWishText("");
  }, []);

  const closeStory = useCallback(() => {
    setActiveIndex(null);
    setProgress(0);
    setIsPaused(false);
    setStoryWishText("");
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return prev + 1 < stories.length ? prev + 1 : null;
    });
    setProgress(0);
    setStoryWishText("");
  }, [stories.length]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return Math.max(0, prev - 1);
    });
    setProgress(0);
    setStoryWishText("");
  }, []);

  // Auto-advance progress bar when modal is open and not paused
  useEffect(() => {
    if (activeIndex === null || isPaused) return undefined;

    const tickMs = 50;
    const step = (tickMs / STORY_DURATION_MS) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          return 100;
        }
        return prev + step;
      });
    }, tickMs);

    return () => clearInterval(timer);
  }, [activeIndex, isPaused]);

  // Tự động chuyển sang khoảnh khắc tiếp theo khi thanh tiến trình đạt 100%
  useEffect(() => {
    if (activeIndex !== null && progress >= 100) {
      goNext();
    }
  }, [activeIndex, progress, goNext]);

  // Hỗ trợ điều khiển modal bằng bàn phím (Esc đóng, mũi tên trái/phải chuyển tin)
  useEffect(() => {
    if (activeIndex === null) return undefined;
    function handleKeyDown(e) {
      if (e.key === "Escape") closeStory();
      else if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, closeStory, goNext, goPrev]);

  // Bật/tắt trạng thái thả tim cho khoảnh khắc đang xem
  function handleToggleLike(story) {
    setLikedStories((prev) => {
      const nextLiked = !prev[story.id];
      if (nextLiked) {
        onNotify?.(`❤️ Đã thả tim khoảnh khắc của ${story.author}!`);
      }
      return { ...prev, [story.id]: nextLiked };
    });
  }

  // Gửi lời chúc nhanh trực tiếp trong modal khoảnh khắc
  function handleSendQuickWish(story, text) {
    const clean = text.trim();
    if (!clean) return;
    setSentWishByStory((prev) => ({ ...prev, [story.id]: clean }));
    setStoryWishText("");
    onNotify?.(`🌸 Đã gửi lời chúc “${clean}” tới ${story.author}!`);
  }

  return (
    <section className="stories-card" aria-label="Khoảnh khắc Xuân 2027">
      <div className="stories-card__header">
        <h2>✨ Khoảnh khắc Xuân 2027</h2>
        <span>{stories.length} câu chuyện mới</span>
      </div>

      {/* Dải thẻ khoảnh khắc nằm ngang (gồm nút tạo bài viết nhanh và các story bạn bè) */}
      <div className="stories-strip">
        <button
          type="button"
          className="story-item story-item--create"
          onClick={onOpenComposer}
        >
          <div className="story-ring story-ring--add">
            <AvatarBadge
              src={currentUser.avatarImage}
              text={currentUser.avatarText}
              bg={currentUser.avatarBg}
              alt={currentUser.name}
              className="story-avatar"
            />
            <span className="story-plus">+</span>
          </div>
          <span className="story-name">Đăng tin</span>
        </button>

        {stories.map((story, idx) => (
          <button
            key={story.id}
            type="button"
            className="story-item"
            onClick={() => openStory(idx)}
          >
            <div className="story-ring" style={{ borderColor: story.accent }}>
              <AvatarBadge
                src={story.avatarImage}
                text={story.avatarText}
                bg={story.avatarBg}
                alt={story.author}
                className="story-avatar"
              />
            </div>
            <span className="story-name">{story.author.split(" ").slice(-2).join(" ")}</span>
          </button>
        ))}
      </div>

      {/* Modal xem chi tiết khoảnh khắc với thanh tiến trình, tạm dừng và khung gửi lời chúc */}
      {activeStory && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Khoảnh khắc của ${activeStory.author}`}
          onClick={closeStory}
        >
          <div className="story-modal" onClick={(e) => e.stopPropagation()}>
            <div className="story-progress-bars" aria-hidden="true">
              {stories.map((s, idx) => {
                const width =
                  idx < activeIndex ? 100 : idx === activeIndex ? progress : 0;
                return (
                  <button
                    key={s.id}
                    type="button"
                    className="story-progress-track"
                    onClick={() => openStory(idx)}
                    aria-label={`Xem khoảnh khắc ${idx + 1}`}
                  >
                    <span
                      className="story-progress-fill"
                      style={{ width: `${width}%` }}
                    />
                  </button>
                );
              })}
            </div>

            <div className="story-modal__top">
              <Link
                to={`/profile/${getProfileSlug(activeStory.handle || getProfileHandleByName(activeStory.author))}`}
                className="story-modal__author author-profile-link"
                onClick={closeStory}
                title={`Xem trang cá nhân của ${activeStory.author}`}
              >
                <AvatarBadge
                  src={activeStory.avatarImage}
                  text={activeStory.avatarText}
                  bg={activeStory.avatarBg}
                  alt={activeStory.author}
                />
                <div>
                  <strong>{activeStory.author}</strong>
                  <small>
                    {activeStory.location} · {activeStory.time}
                  </small>
                </div>
              </Link>
              <div className="story-modal__head-actions">
                <button
                  type="button"
                  className="modal-close"
                  onClick={() => setIsPaused((prev) => !prev)}
                  title={isPaused ? "Tiếp tục tự chạy" : "Tạm dừng"}
                  aria-label={isPaused ? "Tiếp tục" : "Tạm dừng"}
                >
                  {isPaused ? "▶" : "⏸"}
                </button>
                <button
                  type="button"
                  className="modal-close"
                  onClick={closeStory}
                  aria-label="Đóng"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="story-modal__art">
              <FestiveIllustration type={activeStory.illustration} />
            </div>

            <div className="story-modal__caption">
              <h3>{activeStory.title}</h3>
              <p>{activeStory.caption}</p>
            </div>

            <div className="story-modal__interact">
              <div className="story-modal__quick-row">
                <button
                  type="button"
                  className={`story-heart-btn ${
                    likedStories[activeStory.id] ? "story-heart-btn--liked" : ""
                  }`}
                  onClick={() => handleToggleLike(activeStory)}
                >
                  <span>{likedStories[activeStory.id] ? "❤️" : "🤍"}</span>
                  <span>
                    {likedStories[activeStory.id] ? "Đã thả tim" : "Thả tim"}
                  </span>
                </button>

                <div className="story-wish-chips">
                  {QUICK_STORY_WISHES.map((wish) => (
                    <button
                      key={wish}
                      type="button"
                      className="tag-chip"
                      onClick={() => handleSendQuickWish(activeStory, wish)}
                    >
                      {wish}
                    </button>
                  ))}
                </div>
              </div>

              <form
                className="story-wish-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendQuickWish(activeStory, storyWishText);
                }}
              >
                <input
                  type="text"
                  value={storyWishText}
                  onFocus={() => setIsPaused(true)}
                  onBlur={() => setIsPaused(false)}
                  onChange={(e) => setStoryWishText(e.target.value)}
                  placeholder={`Gửi câu chúc nhanh tới ${activeStory.author.split(" ").slice(-1)[0]}...`}
                  aria-label="Gửi lời chúc nhanh cho khoảnh khắc"
                />
                <button
                  type="submit"
                  className="btn-primary btn-sm"
                  disabled={!storyWishText.trim()}
                >
                  Gửi
                </button>
              </form>

              {sentWishByStory[activeStory.id] && (
                <p className="story-wish-sent">
                  ✓ Đã gửi lời chúc: “{sentWishByStory[activeStory.id]}”
                </p>
              )}
            </div>

            <div className="story-modal__nav">
              <button
                type="button"
                className="btn-secondary"
                disabled={activeIndex === 0}
                onClick={goPrev}
              >
                ← Trước
              </button>
              <span>
                {activeIndex + 1} / {stories.length}
              </span>
              <button
                type="button"
                className="btn-primary"
                onClick={goNext}
              >
                {activeIndex + 1 < stories.length ? "Tiếp theo →" : "Đóng"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default StoriesBar;
