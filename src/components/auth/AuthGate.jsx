import { useEffect, useState } from "react";
import App from "../../App";
import { supabase, supabaseConfigError } from "../../lib/supabaseClient";
import AuthScreen from "./AuthScreen";

function AuthGate() {
  const [session, setSession] = useState(null);
  const [isLoading, setIsLoading] = useState(Boolean(supabase));
  const [isRecoveringPassword, setIsRecoveringPassword] = useState(false);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    if (!supabase) return undefined;

    let isMounted = true;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (!isMounted) return;
      setSession(nextSession);
      if (event === "PASSWORD_RECOVERY") setIsRecoveringPassword(true);
      if (event === "SIGNED_OUT") setIsRecoveringPassword(false);
      if (event === "SIGNED_IN") setAuthError("");
    });

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (!isMounted) return;
        if (error) setAuthError(error.message);
        setSession(data.session);
        setIsLoading(false);
      })
      .catch((error) => {
        if (!isMounted) return;
        setAuthError(
          error instanceof Error ? error.message : "Không thể kiểm tra phiên đăng nhập."
        );
        setIsLoading(false);
      });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleSignOut() {
    if (!supabase) return;
    setAuthError("");
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : "Không thể đăng xuất. Vui lòng thử lại."
      );
    }
  }

  if (!supabase) {
    return <AuthScreen configError={supabaseConfigError} />;
  }

  if (isLoading) {
    return (
      <main className="auth-page">
        <p className="auth-notice" role="status">Đang kiểm tra phiên đăng nhập...</p>
      </main>
    );
  }

  if (session && !isRecoveringPassword) {
    return (
      <>
        <App
          key={session.user.id}
          authUser={session.user}
          onSignOut={handleSignOut}
        />
        {authError && (
          <div className="auth-runtime-error" role="alert">
            {authError}
          </div>
        )}
      </>
    );
  }

  return (
    <AuthScreen
      key={isRecoveringPassword ? "reset" : "login"}
      initialMode={isRecoveringPassword ? "reset" : "login"}
      configError={supabaseConfigError}
      globalError={authError}
      onRecoveryComplete={() => setIsRecoveringPassword(false)}
    />
  );
}

export default AuthGate;
