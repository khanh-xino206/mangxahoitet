import PostComposer from "../components/bang-tin/KhungSoanBaiViet";

function CreatePostPage({ currentUser, onCreatePost, inputRef, sending, error }) {
  return (
    <main className="tet-main">
      <section className="create-page">
        <h1>Đăng bài mới</h1>
        <PostComposer
          currentUser={currentUser}
          onCreatePost={onCreatePost}
          inputRef={inputRef}
        />
        {sending && (
          <p className="api-status api-status--loading" role="status">
            Đang gửi bài viết...
          </p>
        )}
        {error && (
          <p className="api-status api-status--error" role="alert">
            {error}
          </p>
        )}
      </section>
    </main>
  );
}

export default CreatePostPage;
