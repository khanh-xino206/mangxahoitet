import { useState } from "react";
import { supabase } from "../../lib/supabaseClient";

const MODE_CONTENT = {
  login: {
    title: "Đăng nhập",
    description: "Đăng nhập để tiếp tục chia sẻ khoảnh khắc Tết.",
    submit: "Đăng nhập",
  },
  signup: {
    title: "Tạo tài khoản",
    description: "Tạo tài khoản Letters Social bằng email của bạn.",
    submit: "Đăng ký",
  },
  forgot: {
    title: "Quên mật khẩu",
    description: "Nhập email để nhận liên kết đặt lại mật khẩu.",
    submit: "Gửi liên kết khôi phục",
  },
  find: {
    title: "Tìm tài khoản",
    description: "Nhập email đã đăng ký. Nếu có tài khoản, chúng tôi sẽ gửi hướng dẫn khôi phục.",
    submit: "Tìm tài khoản",
  },
  reset: {
    title: "Đặt mật khẩu mới",
    description: "Tạo mật khẩu mới cho tài khoản của bạn.",
    submit: "Lưu mật khẩu mới",
  },
};

function authErrorMessage(error) {
  const message = error instanceof Error ? error.message : "Đã xảy ra lỗi. Vui lòng thử lại.";
  const normalized = message.toLowerCase();

  if (normalized.includes("invalid login credentials")) {
    return "Email hoặc mật khẩu chưa chính xác.";
  }
  if (normalized.includes("email not confirmed")) {
    return "Hãy xác nhận email trước khi đăng nhập.";
  }
  if (normalized.includes("password should be at least")) {
    return "Mật khẩu chưa đạt độ dài tối thiểu.";
  }
  return message;
}

function AuthScreen({
  initialMode = "login",
  configError = "",
  globalError = "",
  onRecoveryComplete,
}) {
  const [mode, setMode] = useState(initialMode);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function changeMode(nextMode) {
    setMode(nextMode);
    setMessage("");
    setErrorMessage("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setErrorMessage("");

    if (!supabase) {
      setErrorMessage(configError || "Supabase chưa được cấu hình.");
      return;
    }

    const cleanEmail = email.trim().toLowerCase();
    const redirectTo = new URL(import.meta.env.BASE_URL, window.location.origin).toString();
    setIsSubmitting(true);

    try {
      if (mode === "signup") {
        if (password !== confirmPassword) {
          setErrorMessage("Mật khẩu xác nhận chưa khớp.");
          return;
        }
        if (password.length < 8) {
          setErrorMessage("Mật khẩu cần có ít nhất 8 ký tự.");
          return;
        }

        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: {
            data: { full_name: fullName.trim() },
            emailRedirectTo: redirectTo,
          },
        });
        if (error) throw error;

        if (!data.session) {
          setMessage("Đã tạo yêu cầu đăng ký. Hãy kiểm tra email để xác nhận tài khoản.");
        }
      } else if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });
        if (error) throw error;
      } else if (mode === "forgot" || mode === "find") {
        const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
          redirectTo,
        });
        if (error) throw error;
        setMessage(
          "Nếu email này có tài khoản, hướng dẫn sẽ được gửi đến hộp thư của bạn."
        );
      } else if (mode === "reset") {
        if (password !== confirmPassword) {
          setErrorMessage("Mật khẩu xác nhận chưa khớp.");
          return;
        }
        if (password.length < 8) {
          setErrorMessage("Mật khẩu cần có ít nhất 8 ký tự.");
          return;
        }

        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        setMessage("Đã cập nhật mật khẩu. Bạn đã đăng nhập thành công.");
        onRecoveryComplete?.();
      }
    } catch (error) {
      setErrorMessage(authErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  }

  const content = MODE_CONTENT[mode];
  const needsPassword = mode === "login" || mode === "signup" || mode === "reset";
  const needsConfirmPassword = mode === "signup" || mode === "reset";
  const isConfigured = Boolean(supabase) && !configError;

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="auth-title">
        <div className="auth-card__brand">
          <span aria-hidden="true">🏮</span>
          <p>Letters Social · Tết 2027</p>
        </div>
        <h1 id="auth-title">{content.title}</h1>
        <p className="auth-card__description">{content.description}</p>

        {configError && (
          <p className="auth-message auth-message--error" role="alert">
            {configError}
          </p>
        )}
        {globalError && (
          <p className="auth-message auth-message--error" role="alert">
            {globalError}
          </p>
        )}
        {errorMessage && (
          <p className="auth-message auth-message--error" role="alert">
            {errorMessage}
          </p>
        )}
        {message && (
          <p className="auth-message auth-message--success" role="status">
            {message}
          </p>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === "signup" && (
            <label>
              <span>Họ tên</span>
              <input
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                autoComplete="name"
                maxLength={60}
                required
              />
            </label>
          )}

          {mode !== "reset" && (
            <label>
              <span>Email</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete={mode === "login" ? "username" : "email"}
                required
              />
            </label>
          )}

          {needsPassword && (
            <label>
              <span>{mode === "login" ? "Mật khẩu" : "Mật khẩu mới"}</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                minLength={mode === "login" ? undefined : 8}
                required
              />
            </label>
          )}

          {needsConfirmPassword && (
            <label>
              <span>Nhập lại mật khẩu</span>
              <input
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                autoComplete="new-password"
                minLength={8}
                required
              />
            </label>
          )}

          <button
            type="submit"
            className="btn-primary auth-submit"
            disabled={isSubmitting || !isConfigured}
          >
            {isSubmitting ? "Đang xử lý..." : content.submit}
          </button>
        </form>

        <div className="auth-links">
          {mode === "login" && (
            <>
              <button type="button" onClick={() => changeMode("forgot")}>
                Quên mật khẩu?
              </button>
              <button type="button" onClick={() => changeMode("find")}>
                Tìm tài khoản
              </button>
              <button type="button" onClick={() => changeMode("signup")}>
                Chưa có tài khoản? Đăng ký
              </button>
            </>
          )}
          {mode !== "login" && mode !== "reset" && (
            <button type="button" onClick={() => changeMode("login")}>
              Quay lại đăng nhập
            </button>
          )}
        </div>
      </section>
    </main>
  );
}

export default AuthScreen;
